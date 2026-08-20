import React, { createContext, useContext, useState, useEffect } from "react";
import { Container, ActivityLog, ContainerStatus, Priority } from "../types/container";
import { initialContainers, initialActivityLogs, calculateCoordinates } from "../data/containers";

interface ContainerContextType {
  containers: Container[];
  activityLogs: ActivityLog[];
  selectedContainer: Container | null;
  searchQuery: string;
  searchResult: Container | null;
  searchError: string | null;
  simulationState: "IDLE" | "MOVING_TO_GATE" | "AT_GATE" | "EXITED" | null;
  simulationProgress: number; // 0 to 1 for interpolation
  searchContainer: (query: string) => Container | null;
  setSelectedContainer: (container: Container | null) => void;
  registerContainer: (container: Omit<Container, "coordinates">) => void;
  startMovementSimulation: (tagNumber: string) => void;
  clearSearch: () => void;
  updateContainerStatus: (tagNumber: string, status: ContainerStatus) => void;
}

const ContainerContext = createContext<ContainerContextType | undefined>(undefined);

export const ContainerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [containers, setContainers] = useState<Container[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [selectedContainer, setSelectedContainerState] = useState<Container | null>(null);
  
  // Search states
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchResult, setSearchResult] = useState<Container | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  // Simulation states
  const [simulationState, setSimulationState] = useState<"IDLE" | "MOVING_TO_GATE" | "AT_GATE" | "EXITED" | null>(null);
  const [simulationProgress, setSimulationProgress] = useState<number>(0);
  const [simulatingTag, setSimulatingTag] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedContainers = localStorage.getItem("portsync_containers");
    const savedLogs = localStorage.getItem("portsync_activity_logs");

    if (savedContainers) {
      setContainers(JSON.parse(savedContainers));
    } else {
      setContainers(initialContainers);
      localStorage.setItem("portsync_containers", JSON.stringify(initialContainers));
    }

    if (savedLogs) {
      setActivityLogs(JSON.parse(savedLogs));
    } else {
      setActivityLogs(initialActivityLogs);
      localStorage.setItem("portsync_activity_logs", JSON.stringify(initialActivityLogs));
    }
  }, []);

  const setSelectedContainer = (container: Container | null) => {
    setSelectedContainerState(container);
    if (container) {
      // If we select a container directly (e.g. by clicking in 3D), sync search state
      setSearchResult(container);
      setSearchQuery(container.tagNumber);
      setSearchError(null);
    }
  };

  const searchContainer = (query: string): Container | null => {
    setSearchQuery(query);
    setSearchError(null);

    const trimmed = query.trim().toUpperCase();
    if (!trimmed) {
      setSearchResult(null);
      setSearchError(null);
      return null;
    }

    const found = containers.find(
      (c) => c.tagNumber.toUpperCase() === trimmed || c.containerNumber.toUpperCase() === trimmed
    );

    if (found) {
      setSearchResult(found);
      setSelectedContainerState(found);
      return found;
    } else {
      setSearchResult(null);
      setSearchError("Container not found");
      return null;
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResult(null);
    setSearchError(null);
    setSelectedContainerState(null);
    setSimulationState(null);
    setSimulationProgress(0);
    setSimulatingTag(null);
  };

  const registerContainer = (newContainerData: Omit<Container, "coordinates">) => {
    // Determine the tier dynamically based on existing containers at same slot
    const containersInSlot = containers.filter(
      (c) =>
        c.yard === newContainerData.yard &&
        c.block === newContainerData.block &&
        c.row === newContainerData.row &&
        c.slot === newContainerData.slot &&
        c.status === "IN_YARD"
    );
    const tier = containersInSlot.length;

    const coordinates = calculateCoordinates(
      newContainerData.yard,
      newContainerData.block,
      newContainerData.row,
      newContainerData.slot,
      tier
    );

    const newContainer: Container = {
      ...newContainerData,
      coordinates,
    };

    const updatedContainers = [...containers, newContainer];
    setContainers(updatedContainers);
    localStorage.setItem("portsync_containers", JSON.stringify(updatedContainers));

    // Create activity logs
    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      tagNumber: newContainer.tagNumber,
      containerNumber: newContainer.containerNumber,
      action: "PORT_ENTRY",
      details: `Container registered and placed in Yard ${newContainer.yard}, Block ${newContainer.block}, Row ${newContainer.row}, Slot ${newContainer.slot} (Tier ${tier}).`,
    };

    const updatedLogs = [newLog, ...activityLogs];
    setActivityLogs(updatedLogs);
    localStorage.setItem("portsync_activity_logs", JSON.stringify(updatedLogs));

    // Focus on the newly created container
    setSelectedContainerState(newContainer);
    setSearchResult(newContainer);
  };

  const updateContainerStatus = (tagNumber: string, status: ContainerStatus) => {
    const updatedContainers = containers.map((c) => {
      if (c.tagNumber === tagNumber) {
        return { ...c, status };
      }
      return c;
    });

    setContainers(updatedContainers);
    localStorage.setItem("portsync_containers", JSON.stringify(updatedContainers));

    // Log the change
    const container = containers.find((c) => c.tagNumber === tagNumber);
    if (container) {
      const newLog: ActivityLog = {
        id: `act-${Date.now()}`,
        timestamp: new Date().toISOString(),
        tagNumber,
        containerNumber: container.containerNumber,
        action: "STATUS_UPDATE",
        details: `Container status updated to ${status.replace(/_/g, " ")}.`,
      };

      const updatedLogs = [newLog, ...activityLogs];
      setActivityLogs(updatedLogs);
      localStorage.setItem("portsync_activity_logs", JSON.stringify(updatedLogs));

      if (selectedContainer?.tagNumber === tagNumber) {
        setSelectedContainerState({ ...selectedContainer, status });
        setSearchResult({ ...selectedContainer, status });
      }
    }
  };

  const startMovementSimulation = (tagNumber: string) => {
    const container = containers.find((c) => c.tagNumber === tagNumber);
    if (!container) return;

    setSimulatingTag(tagNumber);
    setSimulationState("MOVING_TO_GATE");
    setSimulationProgress(0);

    // Update status in state: IN_YARD -> READY_TO_DEPART
    updateContainerStatus(tagNumber, "READY_TO_DEPART");

    // Add activity log
    const startLog: ActivityLog = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      tagNumber,
      containerNumber: container.containerNumber,
      action: "SIMULATE_START",
      details: "Movement simulation started. Tow truck dispatching container to Port Gate.",
    };
    setActivityLogs((prev) => [startLog, ...prev]);

    // Animate progress over time
    let progress = 0;
    const interval = setInterval(() => {
      progress += 0.02;
      if (progress >= 1) {
        clearInterval(interval);
        setSimulationProgress(1);
        setSimulationState("AT_GATE");

        // Delay a bit at the gate then mark exited
        setTimeout(() => {
          setSimulationState("EXITED");
          updateContainerStatus(tagNumber, "DELIVERED");
          
          const exitLog: ActivityLog = {
            id: `act-${Date.now() + 1}`,
            timestamp: new Date().toISOString(),
            tagNumber,
            containerNumber: container.containerNumber,
            action: "SIMULATE_EXIT",
            details: "Container passed gate inspection and exited port bounds.",
          };
          setActivityLogs((prev) => [exitLog, ...prev]);
        }, 1500);
      } else {
        setSimulationProgress(progress);
      }
    }, 50);
  };

  // Sync simulated coordinate adjustments back to the container in list
  // Note: For visualization, the 3D scene will calculate the animated coordinate directly based on simulationProgress
  // and original coordinates. This keeps coordinate calculations decoupled from local storage updates.

  return (
    <ContainerContext.Provider
      value={{
        containers,
        activityLogs,
        selectedContainer,
        searchQuery,
        searchResult,
        searchError,
        simulationState,
        simulationProgress,
        searchContainer,
        setSelectedContainer,
        registerContainer,
        startMovementSimulation,
        clearSearch,
        updateContainerStatus,
      }}
    >
      {children}
    </ContainerContext.Provider>
  );
};

export const useContainers = () => {
  const context = useContext(ContainerContext);
  if (context === undefined) {
    throw new Error("useContainers must be used within a ContainerProvider");
  }
  return context;
};
