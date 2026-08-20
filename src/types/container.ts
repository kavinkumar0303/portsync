export type ContainerStatus =
  | "INCOMING"
  | "IN_YARD"
  | "READY_TO_DEPART"
  | "IN_TRANSIT"
  | "DELIVERED"
  | "DELAYED";

export type Priority = "LOW" | "MEDIUM" | "HIGH";

export interface Container {
  tagNumber: string;
  containerNumber: string;
  status: ContainerStatus;
  yard: string; // A, B, C
  block: string; // A1, A2, B1, B2, B3, C1, C2
  row: number;
  slot: number;
  destination: string;
  customer: string;
  containerType: string; // "20 FT" or "40 FT"
  priority: Priority;
  arrivalTime: string;
  expectedDeparture: string;
  coordinates: {
    x: number;
    y: number;
    z: number;
  };
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  tagNumber: string;
  containerNumber: string;
  action: string;
  details: string;
}
