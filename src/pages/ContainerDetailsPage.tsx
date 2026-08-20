import React, { useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useContainers } from "../context/ContainerContext";
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  User, 
  Clock, 
  Weight, 
  Layers, 
  Anchor, 
  CheckCircle2, 
  AlertTriangle, 
  Compass,
  Tag
} from "lucide-react";
import { ContainerStatus, Priority } from "../types/container";

export const ContainerDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { containers, activityLogs, setSelectedContainer } = useContainers();
  const navigate = useNavigate();

  const container = useMemo(() => {
    return containers.find((c) => c.tagNumber === id);
  }, [containers, id]);

  const logs = useMemo(() => {
    return activityLogs.filter((l) => l.tagNumber === id);
  }, [activityLogs, id]);

  if (!container) {
    return (
      <div className="bg-white border border-ambient-grey/50 rounded-xl p-8 text-center space-y-4 select-none">
        <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto" />
        <h2 className="font-heading font-extrabold text-xl text-text-primary">Container Not Found</h2>
        <p className="text-sm text-shadow-navy/70">The container ID requested does not match records in the operational database.</p>
        <button
          onClick={() => navigate("/containers")}
          className="px-4 py-2 bg-brand-primary text-white font-bold rounded-lg text-sm"
        >
          Return to Container List
        </button>
      </div>
    );
  }

  const handleLocate = () => {
    setSelectedContainer(container);
    navigate("/digital-yard");
  };

  // Status visual helpers
  const getStatusBannerColor = (status: ContainerStatus) => {
    switch (status) {
      case "IN_YARD":
        return "bg-brand-primary/10 border-brand-primary/20 text-brand-primary";
      case "READY_TO_DEPART":
        return "bg-emerald-50 border-emerald-200 text-emerald-800";
      case "DELAYED":
        return "bg-rose-50 border-rose-200 text-rose-800";
      case "INCOMING":
        return "bg-blue-50 border-blue-200 text-blue-800";
      case "IN_TRANSIT":
        return "bg-purple-50 border-purple-200 text-purple-800";
      default:
        return "bg-surface-bg border-ambient-grey text-shadow-navy";
    }
  };

  return (
    <div className="space-y-6 select-none max-w-4xl mx-auto">
      {/* Back Link Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-xs font-bold text-brand-secondary hover:text-brand-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Containers
        </button>
        <span className="text-[10px] text-shadow-navy/40 font-bold uppercase">Yard Registry Record</span>
      </div>

      {/* Main Info Hero Box */}
      <div className={`border p-6 rounded-xl ${getStatusBannerColor(container.status)} flex flex-col md:flex-row justify-between items-start md:items-center gap-4`}>
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Tag className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Container Tag Identity</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl text-text-primary">{container.tagNumber}</h1>
          <p className="text-xs font-semibold text-shadow-navy/80">Shipping Serial: <span className="font-bold">{container.containerNumber}</span></p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="text-right hidden sm:block">
            <p className="text-[9px] font-bold text-shadow-navy/50 uppercase">Current Position</p>
            <p className="text-xs font-extrabold text-text-primary">
              {container.status === "IN_TRANSIT" || container.status === "DELIVERED"
                ? "Out of Yard"
                : `Yard ${container.yard} / Block ${container.block}`}
            </p>
          </div>
          {container.status !== "IN_TRANSIT" && container.status !== "DELIVERED" && (
            <button
              onClick={handleLocate}
              className="px-4 py-2 bg-brand-primary hover:bg-brand-secondary text-white font-bold rounded-lg text-xs shadow-md shadow-brand-primary/10 transition-colors"
            >
              Locate on Digital Yard
            </button>
          )}
        </div>
      </div>

      {/* Grid Specs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Core Specs Card */}
        <div className="bg-white border border-ambient-grey/50 rounded-xl p-5 shadow-sm md:col-span-2 space-y-5">
          <h3 className="font-heading font-extrabold text-base text-text-primary border-b border-ambient-grey/20 pb-2">
            Cargo Specifications
          </h3>

          <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs font-semibold text-text-primary">
            <div>
              <span className="text-[10px] text-shadow-navy/50 block font-bold uppercase">Customer/Partner</span>
              <span className="flex items-center mt-0.5">
                <User className="w-4 h-4 mr-2 text-shadow-navy/40" />
                {container.customer}
              </span>
            </div>
            
            <div>
              <span className="text-[10px] text-shadow-navy/50 block font-bold uppercase">Destination Port</span>
              <span className="flex items-center mt-0.5">
                <Compass className="w-4 h-4 mr-2 text-shadow-navy/40" />
                {container.destination}
              </span>
            </div>

            <div>
              <span className="text-[10px] text-shadow-navy/50 block font-bold uppercase">Container Type</span>
              <span className="flex items-center mt-0.5">
                <Layers className="w-4 h-4 mr-2 text-shadow-navy/40" />
                {container.containerType} ISO Standard Box
              </span>
            </div>

            <div>
              <span className="text-[10px] text-shadow-navy/50 block font-bold uppercase">Operational Priority</span>
              <span className={`inline-block mt-0.5 font-bold ${
                container.priority === "HIGH" ? "text-rose-600" :
                container.priority === "MEDIUM" ? "text-brand-secondary" :
                "text-shadow-navy/70"
              }`}>
                {container.priority} PRIORITY
              </span>
            </div>

            <div className="border-t border-ambient-grey/20 pt-4 col-span-2 grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] text-shadow-navy/50 block font-bold uppercase">Registered Arrival</span>
                <span className="flex items-center mt-1 font-medium text-shadow-navy">
                  <Calendar className="w-4 h-4 mr-2 text-shadow-navy/40" />
                  {new Date(container.arrivalTime).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}
                </span>
              </div>

              <div>
                <span className="text-[10px] text-shadow-navy/50 block font-bold uppercase">Expected Departure</span>
                <span className="flex items-center mt-1 font-medium text-shadow-navy">
                  <Calendar className="w-4 h-4 mr-2 text-shadow-navy/40" />
                  {new Date(container.expectedDeparture).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Location Path Grid */}
        <div className="bg-white border border-ambient-grey/50 rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="font-heading font-extrabold text-base text-text-primary border-b border-ambient-grey/20 pb-2">
            Location Map Routing
          </h3>

          {container.status === "IN_TRANSIT" || container.status === "DELIVERED" ? (
            <div className="text-center py-6 text-shadow-navy/40 font-semibold italic text-xs">
              Container is currently transit-bound and has exited physical port stacks.
            </div>
          ) : (
            <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-brand-primary/20">
              <div className="relative">
                <span className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-brand-primary ring-4 ring-brand-primary/10"></span>
                <p className="text-[10px] font-bold text-shadow-navy/50 uppercase">Terminal Gate</p>
                <p className="text-xs font-bold text-text-primary">PORT Bounds Entry</p>
              </div>

              <div className="relative">
                <span className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-brand-primary ring-4 ring-brand-primary/10"></span>
                <p className="text-[10px] font-bold text-shadow-navy/50 uppercase">Yard Zone</p>
                <p className="text-xs font-bold text-text-primary">Yard Zone {container.yard}</p>
              </div>

              <div className="relative">
                <span className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-brand-primary ring-4 ring-brand-primary/10"></span>
                <p className="text-[10px] font-bold text-shadow-navy/50 uppercase">Block Registry</p>
                <p className="text-xs font-bold text-text-primary">Block Stack {container.block}</p>
              </div>

              <div className="relative">
                <span className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-brand-secondary ring-4 ring-brand-secondary/10 animate-pulse"></span>
                <p className="text-[10px] font-bold text-brand-primary uppercase">Exact Coordinates</p>
                <p className="text-xs font-bold text-text-primary">Row 0{container.row} / Slot 0{container.slot}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* History log timeline */}
      <div className="bg-white border border-ambient-grey/50 rounded-xl p-5 shadow-sm">
        <h3 className="font-heading font-extrabold text-base text-text-primary mb-4 flex items-center">
          <Clock className="w-4 h-4 mr-2 text-brand-primary" />
          Container Operational Log
        </h3>
        
        {logs.length > 0 ? (
          <div className="relative border-l border-ambient-grey/30 ml-3.5 pl-6 space-y-4">
            {logs.map((log) => (
              <div key={log.id} className="relative">
                <span className="absolute -left-[30px] top-1.5 w-2 h-2 rounded-full bg-ambient-grey border-2 border-white ring-2 ring-ambient-grey/20"></span>
                <p className="text-xs font-bold text-text-primary">{log.details}</p>
                <span className="text-[10px] text-shadow-navy/40 font-semibold block mt-0.5">
                  {new Date(log.timestamp).toLocaleString()} — Action ID: {log.action}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs font-semibold text-shadow-navy/60 italic text-center py-4">
            No logged operational updates for this container.
          </p>
        )}
      </div>
    </div>
  );
};
export default ContainerDetailsPage;
