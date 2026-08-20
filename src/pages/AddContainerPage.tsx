import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useContainers } from "../context/ContainerContext";
import { ContainerStatus, Priority } from "../types/container";
import { CheckCircle2, ShieldAlert, PlusCircle, ArrowLeft } from "lucide-react";

export const AddContainerPage: React.FC = () => {
  const { registerContainer, containers } = useContainers();
  const navigate = useNavigate();

  // Form Fields
  const [tagNumber, setTagNumber] = useState("");
  const [containerNumber, setContainerNumber] = useState("");
  const [containerType, setContainerType] = useState("40 FT");
  const [customer, setCustomer] = useState("");
  const [destination, setDestination] = useState("");
  const [arrivalTime, setArrivalTime] = useState(new Date().toISOString().substring(0, 16));
  const [expectedDeparture, setExpectedDeparture] = useState("");
  const [priority, setPriority] = useState<Priority>("MEDIUM");
  const [yard, setYard] = useState("B");
  const [block, setBlock] = useState("B3");
  const [row, setRow] = useState(1);
  const [slot, setSlot] = useState(1);

  // Status and messages
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Dynamic blocks selection depending on selected Yard
  const blocksForYard = useMemo(() => {
    if (yard === "A") return ["A1", "A2"];
    if (yard === "B") return ["B1", "B2", "B3"];
    if (yard === "C") return ["C1", "C2"];
    return [];
  }, [yard]);

  // Adjust Block if yard changes
  React.useEffect(() => {
    if (blocksForYard.length > 0 && !blocksForYard.includes(block)) {
      setBlock(blocksForYard[0]);
    }
  }, [yard, blocksForYard, block]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Basic Validation
    if (!tagNumber.trim() || !containerNumber.trim() || !customer.trim() || !destination.trim() || !expectedDeparture) {
      setError("Please fill in all required operational fields.");
      return;
    }

    // Check duplicate tags
    const duplicate = containers.some(
      (c) => c.tagNumber.toUpperCase() === tagNumber.trim().toUpperCase() ||
             c.containerNumber.toUpperCase() === containerNumber.trim().toUpperCase()
    );
    if (duplicate) {
      setError("A container with this Tag Number or Serial Number already exists in the registry.");
      return;
    }

    // Register Container
    registerContainer({
      tagNumber: tagNumber.trim().toUpperCase(),
      containerNumber: containerNumber.trim().toUpperCase(),
      status: "IN_YARD",
      yard,
      block,
      row: Number(row),
      slot: Number(slot),
      destination: destination.trim(),
      customer: customer.trim(),
      containerType,
      priority,
      arrivalTime: new Date(arrivalTime).toISOString(),
      expectedDeparture: new Date(expectedDeparture).toISOString(),
    });

    setSuccess(true);
    
    // Clear major fields
    setTagNumber("");
    setContainerNumber("");
    setCustomer("");
    setDestination("");

    // Auto navigate after small delay
    setTimeout(() => {
      navigate("/containers");
    }, 2000);
  };

  return (
    <div className="space-y-6 select-none max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate("/containers")}
          className="flex items-center text-xs font-bold text-brand-secondary hover:text-brand-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Containers
        </button>
        <h1 className="font-heading font-extrabold text-2xl text-text-primary">Register New Container</h1>
      </div>

      <div className="bg-white border border-ambient-grey/50 rounded-xl p-6 sm:p-8 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-lg flex items-start text-xs font-semibold">
              <ShieldAlert className="w-4 h-4 mr-2.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-lg flex items-start text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4 mr-2.5 shrink-0" />
              <span>Container successfully registered. Redirecting to container table...</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Tag Number */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-shadow-navy uppercase tracking-wider">
                Tag Number <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. PS-2026-001250"
                required
                value={tagNumber}
                onChange={(e) => setTagNumber(e.target.value)}
                className="w-full px-3 py-2 bg-surface-bg border border-ambient-grey rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary placeholder:text-shadow-navy/30 text-text-primary"
              />
            </div>

            {/* Container Serial Number */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-shadow-navy uppercase tracking-wider">
                Container Number <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. MSCU1234568"
                required
                value={containerNumber}
                onChange={(e) => setContainerNumber(e.target.value)}
                className="w-full px-3 py-2 bg-surface-bg border border-ambient-grey rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary placeholder:text-shadow-navy/30 text-text-primary"
              />
            </div>

            {/* Customer Partner */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-shadow-navy uppercase tracking-wider">
                Customer Partner <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. ABC Logistics"
                required
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                className="w-full px-3 py-2 bg-surface-bg border border-ambient-grey rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary placeholder:text-shadow-navy/30 text-text-primary"
              />
            </div>

            {/* Destination */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-shadow-navy uppercase tracking-wider">
                Destination Port <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Chennai"
                required
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-3 py-2 bg-surface-bg border border-ambient-grey rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary placeholder:text-shadow-navy/30 text-text-primary"
              />
            </div>

            {/* Container Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-shadow-navy uppercase tracking-wider">Container Size</label>
              <select
                value={containerType}
                onChange={(e) => setContainerType(e.target.value)}
                className="w-full px-3 py-2 bg-surface-bg border border-ambient-grey rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary text-shadow-navy"
              >
                <option value="20 FT">20 FT Standard Box</option>
                <option value="40 FT">40 FT Standard Box</option>
              </select>
            </div>

            {/* Operational Priority */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-shadow-navy uppercase tracking-wider">Priority Level</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="w-full px-3 py-2 bg-surface-bg border border-ambient-grey rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary text-shadow-navy"
              >
                <option value="LOW">Low priority</option>
                <option value="MEDIUM">Medium priority</option>
                <option value="HIGH">High priority</option>
              </select>
            </div>

            {/* Arrival Time */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-shadow-navy uppercase tracking-wider">Arrival Time</label>
              <input
                type="datetime-local"
                value={arrivalTime}
                onChange={(e) => setArrivalTime(e.target.value)}
                className="w-full px-3 py-2 bg-surface-bg border border-ambient-grey rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary text-shadow-navy"
              />
            </div>

            {/* Expected Departure */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-shadow-navy uppercase tracking-wider">
                Expected Departure <span className="text-rose-500">*</span>
              </label>
              <input
                type="datetime-local"
                required
                value={expectedDeparture}
                onChange={(e) => setExpectedDeparture(e.target.value)}
                className="w-full px-3 py-2 bg-surface-bg border border-ambient-grey rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary text-shadow-navy"
              />
            </div>
          </div>

          {/* Grid Layout Parameters */}
          <div className="border-t border-ambient-grey/20 pt-5 space-y-4">
            <h3 className="font-heading font-extrabold text-sm text-text-primary uppercase tracking-wider">
              Terminal Grid Positioning
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {/* Yard select */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-shadow-navy uppercase">Yard Zone</label>
                <select
                  value={yard}
                  onChange={(e) => setYard(e.target.value)}
                  className="w-full py-2 px-3 bg-surface-bg border border-ambient-grey rounded-lg text-xs font-bold focus:outline-none focus:ring-1 focus:ring-brand-primary text-shadow-navy"
                >
                  <option value="A">Yard A (Left)</option>
                  <option value="B">Yard B (Center)</option>
                  <option value="C">Yard C (Right)</option>
                </select>
              </div>

              {/* Block select */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-shadow-navy uppercase">Block ID</label>
                <select
                  value={block}
                  onChange={(e) => setBlock(e.target.value)}
                  className="w-full py-2 px-3 bg-surface-bg border border-ambient-grey rounded-lg text-xs font-bold focus:outline-none focus:ring-1 focus:ring-brand-primary text-shadow-navy"
                >
                  {blocksForYard.map((bl) => (
                    <option key={bl} value={bl}>
                      Block {bl}
                    </option>
                  ))}
                </select>
              </div>

              {/* Row Select */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-shadow-navy uppercase">Row (1-5)</label>
                <select
                  value={row}
                  onChange={(e) => setRow(Number(e.target.value))}
                  className="w-full py-2 px-3 bg-surface-bg border border-ambient-grey rounded-lg text-xs font-bold focus:outline-none focus:ring-1 focus:ring-brand-primary text-shadow-navy"
                >
                  {[1, 2, 3, 4, 5].map((r) => (
                    <option key={r} value={r}>
                      Row 0{r}
                    </option>
                  ))}
                </select>
              </div>

              {/* Slot Select */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-shadow-navy uppercase">Slot (1-10)</label>
                <select
                  value={slot}
                  onChange={(e) => setSlot(Number(e.target.value))}
                  className="w-full py-2 px-3 bg-surface-bg border border-ambient-grey rounded-lg text-xs font-bold focus:outline-none focus:ring-1 focus:ring-brand-primary text-shadow-navy"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((s) => (
                    <option key={s} value={s}>
                      Slot {s < 10 ? `0${s}` : s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <p className="text-[10px] text-shadow-navy/50 font-bold leading-normal">
              Note: The Y tier coordinate is determined dynamically based on the current number of containers stacked in the target slot.
            </p>
          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-ambient-grey/20 flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 bg-brand-primary hover:bg-brand-secondary text-white font-bold rounded-lg text-sm shadow-md shadow-brand-primary/10 flex items-center"
            >
              <PlusCircle className="w-4 h-4 mr-2" />
              Register Container
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default AddContainerPage;
