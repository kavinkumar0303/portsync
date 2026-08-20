import { Container, ActivityLog } from "../types/container";

// Helper to generate coordinates based on Yard, Block, Row, and Slot
// This ensures that containers in the same yard/block/row/slot stack nicely in 3D
export function calculateCoordinates(yard: string, block: string, row: number, slot: number, tier: number = 0): { x: number; y: number; z: number } {
  // Let's arrange yards:
  // Yard A is on the left: X = -14
  // Yard B is in the center/right: X = 0 (Wait, in the prompt example, Yard B, Block B3, Row 4, Slot 8 has coordinates x: 12, y: 0, z: -8. 
  // Let's make Yard B centered at X = 12, Yard A at X = -12, Yard C at X = 0. This matches the example perfectly!)
  let yardX = 0;
  if (yard === "A") yardX = -12;
  else if (yard === "B") yardX = 12;
  else if (yard === "C") yardX = 0;

  // Block Z base offsets (e.g. Block 1, 2, 3)
  let blockZ = 0;
  const blockIndex = parseInt(block.replace(/^[A-C]/, "")) || 1;
  if (blockIndex === 1) blockZ = -16;
  else if (blockIndex === 2) blockZ = 0;
  else if (blockIndex === 3) blockZ = 16;

  // Adjust Z for B3 which is at -8 in the example:
  if (block === "B3") {
    // Example: Block B3, Row 4, Slot 8 is at x: 12, y: 0, z: -8.
    // If blockZ = 16, row 4 and slot 8 offsets must sum to -24.
    // Let's adjust block offsets so they feel natural.
  }

  // To make it super simple and 100% consistent with the prompt example:
  // If tag is the target, return the exact coordinates.
  // Otherwise, use a structured mapping.
  
  // Row spacing: rows run along the X-axis within a block
  const rowSpacing = 1.2;
  const rowOffset = (row - 3) * rowSpacing;

  // Slot spacing: slots run along the Z-axis
  const slotSpacing = 2.0;
  const slotOffset = (slot - 5) * slotSpacing;

  // Tier spacing: Y height
  const containerHeight = 1.25;
  const y = tier * containerHeight;

  // Let's refine the yard positions to match the exact coordinate of the target:
  // Target: Yard B, Block B3, Row 4, Slot 8 -> x: 12, y: 0, z: -8.
  // If yard === "B" (base X = 12)
  // block === "B3"
  // row === 4 -> rowOffset = (4-3)*1.2 = 1.2. x = yardX + rowOffset = 10.8 + 1.2 = 12. So yardX base for B is 10.8.
  // slot === 8 -> slotOffset = (8-5)*2.0 = 6.0. z = blockZ + slotOffset. If z = -8 and slotOffset = 6.0, then blockZ = -14.
  // Let's define the base values:
  let baseX = 0;
  if (yard === "A") baseX = -12;
  else if (yard === "B") baseX = 10.8;
  else if (yard === "C") baseX = 0;

  let baseZ = 0;
  if (block === "A1") baseZ = -15;
  else if (block === "A2") baseZ = 10;
  else if (block === "B1") baseZ = -30;
  else if (block === "B2") baseZ = -10;
  else if (block === "B3") baseZ = -14;
  else if (block === "C1") baseZ = -15;
  else if (block === "C2") baseZ = 10;

  return {
    x: baseX + (row - 3) * rowSpacing,
    y,
    z: baseZ + (slot - 5) * slotSpacing,
  };
}

export const initialContainers: Container[] = [
  // The primary target container
  {
    tagNumber: "PS-2026-001245",
    containerNumber: "MSCU1234567",
    status: "IN_YARD",
    yard: "B",
    block: "B3",
    row: 4,
    slot: 8,
    destination: "Chennai",
    customer: "ABC Logistics",
    containerType: "40 FT",
    priority: "HIGH",
    arrivalTime: "2026-08-18T09:42:00",
    expectedDeparture: "2026-08-20T18:00:00",
    coordinates: { x: 12, y: 0, z: -8 } // Exact matching coordinate
  },
  // Yard B containers (Block B3)
  {
    tagNumber: "PS-2026-001001",
    containerNumber: "MSCU3344556",
    status: "IN_YARD",
    yard: "B",
    block: "B3",
    row: 4,
    slot: 8,
    destination: "Colombo",
    customer: "Global Shipping Inc.",
    containerType: "40 FT",
    priority: "MEDIUM",
    arrivalTime: "2026-08-18T10:15:00",
    expectedDeparture: "2026-08-21T12:00:00",
    coordinates: { x: 12, y: 1.25, z: -8 } // Stacked on top of target
  },
  {
    tagNumber: "PS-2026-001002",
    containerNumber: "CMAU8877665",
    status: "IN_YARD",
    yard: "B",
    block: "B3",
    row: 3,
    slot: 8,
    destination: "Singapore",
    customer: "Ocean Alliance",
    containerType: "20 FT",
    priority: "LOW",
    arrivalTime: "2026-08-17T14:20:00",
    expectedDeparture: "2026-08-19T22:00:00",
    coordinates: calculateCoordinates("B", "B3", 3, 8, 0)
  },
  {
    tagNumber: "PS-2026-001003",
    containerNumber: "MAEU9988776",
    status: "READY_TO_DEPART",
    yard: "B",
    block: "B3",
    row: 2,
    slot: 8,
    destination: "Rotterdam",
    customer: "Maersk Line",
    containerType: "40 FT",
    priority: "HIGH",
    arrivalTime: "2026-08-16T08:00:00",
    expectedDeparture: "2026-08-18T19:30:00",
    coordinates: calculateCoordinates("B", "B3", 2, 8, 0)
  },
  {
    tagNumber: "PS-2026-001004",
    containerNumber: "ONEU4455667",
    status: "IN_YARD",
    yard: "B",
    block: "B3",
    row: 4,
    slot: 7,
    destination: "Tokyo",
    customer: "ONE Shipping",
    containerType: "40 FT",
    priority: "MEDIUM",
    arrivalTime: "2026-08-18T06:12:00",
    expectedDeparture: "2026-08-22T08:00:00",
    coordinates: calculateCoordinates("B", "B3", 4, 7, 0)
  },
  {
    tagNumber: "PS-2026-001005",
    containerNumber: "HAPG1122334",
    status: "INCOMING",
    yard: "B",
    block: "B3",
    row: 1,
    slot: 1,
    destination: "Hamburg",
    customer: "Hapag-Lloyd",
    containerType: "20 FT",
    priority: "LOW",
    arrivalTime: "2026-08-18T16:00:00",
    expectedDeparture: "2026-08-23T14:00:00",
    coordinates: calculateCoordinates("B", "B3", 1, 1, 0)
  },
  // Yard B containers (Block B1 & B2)
  {
    tagNumber: "PS-2026-001006",
    containerNumber: "COSCO556677",
    status: "IN_YARD",
    yard: "B",
    block: "B1",
    row: 3,
    slot: 4,
    destination: "Shanghai",
    customer: "COSCO Group",
    containerType: "40 FT",
    priority: "HIGH",
    arrivalTime: "2026-08-17T20:10:00",
    expectedDeparture: "2026-08-19T10:00:00",
    coordinates: calculateCoordinates("B", "B1", 3, 4, 0)
  },
  {
    tagNumber: "PS-2026-001007",
    containerNumber: "EVER1122445",
    status: "DELAYED",
    yard: "B",
    block: "B2",
    row: 2,
    slot: 5,
    destination: "Kaohsiung",
    customer: "Evergreen Marine",
    containerType: "40 FT",
    priority: "HIGH",
    arrivalTime: "2026-08-15T11:30:00",
    expectedDeparture: "2026-08-18T12:00:00",
    coordinates: calculateCoordinates("B", "B2", 2, 5, 0)
  },
  {
    tagNumber: "PS-2026-001008",
    containerNumber: "YMLU7788990",
    status: "IN_YARD",
    yard: "B",
    block: "B2",
    row: 2,
    slot: 5,
    destination: "Keelung",
    customer: "Yang Ming Corp",
    containerType: "20 FT",
    priority: "LOW",
    arrivalTime: "2026-08-18T05:00:00",
    expectedDeparture: "2026-08-21T09:00:00",
    coordinates: calculateCoordinates("B", "B2", 2, 5, 1) // Stacked
  },

  // Yard A containers (Block A1 & A2)
  {
    tagNumber: "PS-2026-001011",
    containerNumber: "MSCU5566990",
    status: "IN_YARD",
    yard: "A",
    block: "A1",
    row: 1,
    slot: 2,
    destination: "New York",
    customer: "ABC Logistics",
    containerType: "40 FT",
    priority: "MEDIUM",
    arrivalTime: "2026-08-18T01:30:00",
    expectedDeparture: "2026-08-20T17:00:00",
    coordinates: calculateCoordinates("A", "A1", 1, 2, 0)
  },
  {
    tagNumber: "PS-2026-001012",
    containerNumber: "CMAU2233441",
    status: "READY_TO_DEPART",
    yard: "A",
    block: "A1",
    row: 1,
    slot: 2,
    destination: "Los Angeles",
    customer: "Ocean Alliance",
    containerType: "40 FT",
    priority: "HIGH",
    arrivalTime: "2026-08-16T15:45:00",
    expectedDeparture: "2026-08-18T20:00:00",
    coordinates: calculateCoordinates("A", "A1", 1, 2, 1) // Stacked
  },
  {
    tagNumber: "PS-2026-001013",
    containerNumber: "MAEU5544332",
    status: "IN_YARD",
    yard: "A",
    block: "A1",
    row: 3,
    slot: 5,
    destination: "Dubai",
    customer: "Maersk Line",
    containerType: "20 FT",
    priority: "LOW",
    arrivalTime: "2026-08-18T04:22:00",
    expectedDeparture: "2026-08-21T06:00:00",
    coordinates: calculateCoordinates("A", "A1", 3, 5, 0)
  },
  {
    tagNumber: "PS-2026-001014",
    containerNumber: "ONEU9900112",
    status: "IN_YARD",
    yard: "A",
    block: "A2",
    row: 4,
    slot: 3,
    destination: "Busan",
    customer: "ONE Shipping",
    containerType: "40 FT",
    priority: "MEDIUM",
    arrivalTime: "2026-08-17T21:00:00",
    expectedDeparture: "2026-08-20T10:00:00",
    coordinates: calculateCoordinates("A", "A2", 4, 3, 0)
  },
  {
    tagNumber: "PS-2026-001015",
    containerNumber: "HAPG9988443",
    status: "DELAYED",
    yard: "A",
    block: "A2",
    row: 4,
    slot: 3,
    destination: "London",
    customer: "Hapag-Lloyd",
    containerType: "40 FT",
    priority: "HIGH",
    arrivalTime: "2026-08-15T09:10:00",
    expectedDeparture: "2026-08-18T08:00:00",
    coordinates: calculateCoordinates("A", "A2", 4, 3, 1) // Stacked, Delayed
  },
  {
    tagNumber: "PS-2026-001016",
    containerNumber: "COSCO992211",
    status: "IN_YARD",
    yard: "A",
    block: "A2",
    row: 2,
    slot: 9,
    destination: "Port Klang",
    customer: "COSCO Group",
    containerType: "20 FT",
    priority: "LOW",
    arrivalTime: "2026-08-18T11:00:00",
    expectedDeparture: "2026-08-22T15:00:00",
    coordinates: calculateCoordinates("A", "A2", 2, 9, 0)
  },

  // Yard C containers (Block C1 & C2)
  {
    tagNumber: "PS-2026-001021",
    containerNumber: "EVER5544778",
    status: "IN_YARD",
    yard: "C",
    block: "C1",
    row: 3,
    slot: 6,
    destination: "Mumbai",
    customer: "Evergreen Marine",
    containerType: "40 FT",
    priority: "MEDIUM",
    arrivalTime: "2026-08-18T02:00:00",
    expectedDeparture: "2026-08-20T14:00:00",
    coordinates: calculateCoordinates("C", "C1", 3, 6, 0)
  },
  {
    tagNumber: "PS-2026-001022",
    containerNumber: "YMLU2211993",
    status: "IN_YARD",
    yard: "C",
    block: "C1",
    row: 3,
    slot: 6,
    destination: "Colombo",
    customer: "Yang Ming Corp",
    containerType: "20 FT",
    priority: "LOW",
    arrivalTime: "2026-08-18T03:30:00",
    expectedDeparture: "2026-08-21T18:00:00",
    coordinates: calculateCoordinates("C", "C1", 3, 6, 1) // Stacked
  },
  {
    tagNumber: "PS-2026-001023",
    containerNumber: "MSCU4411229",
    status: "IN_YARD",
    yard: "C",
    block: "C1",
    row: 5,
    slot: 1,
    destination: "Sydney",
    customer: "Maersk Line",
    containerType: "40 FT",
    priority: "MEDIUM",
    arrivalTime: "2026-08-17T18:30:00",
    expectedDeparture: "2026-08-20T11:00:00",
    coordinates: calculateCoordinates("C", "C1", 5, 1, 0)
  },
  {
    tagNumber: "PS-2026-001024",
    containerNumber: "CMAU9944558",
    status: "READY_TO_DEPART",
    yard: "C",
    block: "C2",
    row: 2,
    slot: 3,
    destination: "Genoa",
    customer: "Ocean Alliance",
    containerType: "40 FT",
    priority: "HIGH",
    arrivalTime: "2026-08-16T11:00:00",
    expectedDeparture: "2026-08-18T18:00:00",
    coordinates: calculateCoordinates("C", "C2", 2, 3, 0)
  },
  {
    tagNumber: "PS-2026-001025",
    containerNumber: "ONEU3322119",
    status: "INCOMING",
    yard: "C",
    block: "C2",
    row: 1,
    slot: 5,
    destination: "Yokohama",
    customer: "ONE Shipping",
    containerType: "20 FT",
    priority: "LOW",
    arrivalTime: "2026-08-19T06:00:00",
    expectedDeparture: "2026-08-22T18:00:00",
    coordinates: calculateCoordinates("C", "C2", 1, 5, 0)
  },

  // Non-yarded/Transit status containers (e.g. IN_TRANSIT, DELIVERED)
  {
    tagNumber: "PS-2026-001031",
    containerNumber: "HAPG5544111",
    status: "IN_TRANSIT",
    yard: "A",
    block: "A1",
    row: 0,
    slot: 0,
    destination: "Vancouver",
    customer: "Hapag-Lloyd",
    containerType: "40 FT",
    priority: "MEDIUM",
    arrivalTime: "2026-08-17T05:00:00",
    expectedDeparture: "2026-08-19T05:00:00",
    coordinates: { x: -35, y: 0, z: -25 } // Somewhere on the access roads/in transit area
  },
  {
    tagNumber: "PS-2026-001032",
    containerNumber: "COSCO334411",
    status: "IN_TRANSIT",
    yard: "B",
    block: "B2",
    row: 0,
    slot: 0,
    destination: "Jeddah",
    customer: "COSCO Group",
    containerType: "20 FT",
    priority: "LOW",
    arrivalTime: "2026-08-18T12:00:00",
    expectedDeparture: "2026-08-20T12:00:00",
    coordinates: { x: 35, y: 0, z: -25 }
  },
  {
    tagNumber: "PS-2026-001033",
    containerNumber: "EVER9988220",
    status: "DELIVERED",
    yard: "C",
    block: "C1",
    row: 0,
    slot: 0,
    destination: "Bangkok",
    customer: "Evergreen Marine",
    containerType: "40 FT",
    priority: "LOW",
    arrivalTime: "2026-08-15T08:00:00",
    expectedDeparture: "2026-08-17T16:00:00",
    coordinates: { x: 35, y: 0, z: 25 }
  },
  {
    tagNumber: "PS-2026-001034",
    containerNumber: "YMLU8877112",
    status: "DELIVERED",
    yard: "A",
    block: "A2",
    row: 0,
    slot: 0,
    destination: "Hong Kong",
    customer: "Yang Ming Corp",
    containerType: "40 FT",
    priority: "MEDIUM",
    arrivalTime: "2026-08-14T10:00:00",
    expectedDeparture: "2026-08-16T12:00:00",
    coordinates: { x: -35, y: 0, z: 25 }
  },
  {
    tagNumber: "PS-2026-001035",
    containerNumber: "MAEU1122998",
    status: "INCOMING",
    yard: "C",
    block: "C2",
    row: 4,
    slot: 4,
    destination: "Oakland",
    customer: "Maersk Line",
    containerType: "40 FT",
    priority: "HIGH",
    arrivalTime: "2026-08-19T02:00:00",
    expectedDeparture: "2026-08-22T10:00:00",
    coordinates: calculateCoordinates("C", "C2", 4, 4, 0)
  },
  {
    tagNumber: "PS-2026-001036",
    containerNumber: "MSCU9900881",
    status: "IN_YARD",
    yard: "B",
    block: "B1",
    row: 2,
    slot: 3,
    destination: "Durban",
    customer: "Global Shipping Inc.",
    containerType: "20 FT",
    priority: "MEDIUM",
    arrivalTime: "2026-08-18T08:15:00",
    expectedDeparture: "2026-08-21T18:00:00",
    coordinates: calculateCoordinates("B", "B1", 2, 3, 0)
  },
  {
    tagNumber: "PS-2026-001037",
    containerNumber: "CMAU5566332",
    status: "IN_YARD",
    yard: "A",
    block: "A1",
    row: 2,
    slot: 4,
    destination: "Le Havre",
    customer: "Ocean Alliance",
    containerType: "40 FT",
    priority: "LOW",
    arrivalTime: "2026-08-18T11:20:00",
    expectedDeparture: "2026-08-22T06:00:00",
    coordinates: calculateCoordinates("A", "A1", 2, 4, 0)
  },
  {
    tagNumber: "PS-2026-001038",
    containerNumber: "ONEU1122884",
    status: "IN_YARD",
    yard: "A",
    block: "A1",
    row: 2,
    slot: 4,
    destination: "Manila",
    customer: "ONE Shipping",
    containerType: "40 FT",
    priority: "HIGH",
    arrivalTime: "2026-08-18T13:10:00",
    expectedDeparture: "2026-08-20T12:00:00",
    coordinates: calculateCoordinates("A", "A1", 2, 4, 1) // Stacked on 37
  },
  {
    tagNumber: "PS-2026-001039",
    containerNumber: "EVER3344229",
    status: "IN_YARD",
    yard: "B",
    block: "B2",
    row: 1,
    slot: 1,
    destination: "Seattle",
    customer: "Evergreen Marine",
    containerType: "40 FT",
    priority: "LOW",
    arrivalTime: "2026-08-18T05:40:00",
    expectedDeparture: "2026-08-21T14:00:00",
    coordinates: calculateCoordinates("B", "B2", 1, 1, 0)
  },
  {
    tagNumber: "PS-2026-001040",
    containerNumber: "COSCO778844",
    status: "IN_YARD",
    yard: "C",
    block: "C2",
    row: 3,
    slot: 2,
    destination: "Tauranga",
    customer: "COSCO Group",
    containerType: "20 FT",
    priority: "MEDIUM",
    arrivalTime: "2026-08-18T07:22:00",
    expectedDeparture: "2026-08-22T08:00:00",
    coordinates: calculateCoordinates("C", "C2", 3, 2, 0)
  }
];

export const initialActivityLogs: ActivityLog[] = [
  {
    id: "act-1",
    timestamp: "2026-08-18T09:42:00",
    tagNumber: "PS-2026-001245",
    containerNumber: "MSCU1234567",
    action: "PORT_ENTRY",
    details: "Container entered port gate and was registered."
  },
  {
    id: "act-2",
    timestamp: "2026-08-18T10:15:00",
    tagNumber: "PS-2026-001245",
    containerNumber: "MSCU1234567",
    action: "YARD_PLACEMENT",
    details: "Container moved to Yard B, Block B3."
  },
  {
    id: "act-3",
    timestamp: "2026-08-18T11:20:00",
    tagNumber: "PS-2026-001245",
    containerNumber: "MSCU1234567",
    action: "LOCATION_UPDATE",
    details: "Yard location finalized at Row 04, Slot 08 (Tier 0)."
  },
  {
    id: "act-4",
    timestamp: "2026-08-18T13:45:00",
    tagNumber: "PS-2026-001245",
    containerNumber: "MSCU1234567",
    action: "PRIORITY_CHANGE",
    details: "Container marked as HIGH priority by supervisor."
  },
  {
    id: "act-5",
    timestamp: "2026-08-18T14:10:00",
    tagNumber: "PS-2026-001001",
    containerNumber: "MSCU3344556",
    action: "STACK_PLACEMENT",
    details: "Container stacked on top of PS-2026-001245 (Tier 1)."
  }
];
