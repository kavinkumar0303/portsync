import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useContainers } from "../context/ContainerContext";
import { DigitalYard } from "../components/DigitalYard";
import { Search, MapPin, Truck, ArrowRight, X, Anchor, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const DigitalYardPage: React.FC = () => {
  const { 
    selectedContainer, 
    setSelectedContainer,
    searchContainer,
    searchQuery,
    searchError,
    clearSearch,
    startMovementSimulation,
    simulationState
  } = useContainers();

  const [inputVal, setInputVal] = useState("");
  const navigate = useNavigate();

  // Keep input in sync with global search query
  useEffect(() => {
    setInputVal(searchQuery);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      searchContainer(inputVal);
    }
  };

  const handleSimulate = () => {
    if (selectedContainer) {
      startMovementSimulation(selectedContainer.tagNumber);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-4 select-none">
      {/* Top Search Controls Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shrink-0">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-text-primary">Interactive Digital Yard</h1>
          <p className="text-xs sm:text-sm text-shadow-navy/70">3D workspace grid visualization of all active port containers.</p>
        </div>

        {/* 3D Page Search Bar */}
        <form onSubmit={handleSearchSubmit} className="max-w-xs w-full self-start sm:self-center">
          <div className="relative">
            <input
              type="text"
              placeholder="Search Tag e.g. PS-2026-001245"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="w-full pl-9 pr-8 py-2 bg-white border border-ambient-grey/60 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-brand-primary placeholder:text-shadow-navy/40 text-text-primary font-semibold"
            />
            <Search className="w-4 h-4 text-shadow-navy/40 absolute left-3 top-2.5" />
            {inputVal && (
              <button
                type="button"
                onClick={() => {
                  setInputVal("");
                  clearSearch();
                }}
                className="absolute right-3 top-2.5 text-[10px] font-bold text-shadow-navy/50 hover:text-brand-primary"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          {searchError && (
            <p className="text-[10px] text-rose-600 font-bold mt-1 text-right">{searchError}</p>
          )}
        </form>
      </div>

      {/* Main 3D Workspace Grid & Overlay Panels */}
      <div className="flex-1 flex flex-col lg:flex-row gap-5 relative overflow-hidden min-h-0">
        
        {/* 3D Canvas Box */}
        <div className="flex-1 min-h-[300px] lg:min-h-0 relative">
          <DigitalYard />
        </div>

        {/* Floating Side details inspector panel */}
        <AnimatePresence>
          {selectedContainer ? (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-full lg:w-80 bg-white border border-ambient-grey/50 rounded-xl p-5 shadow-lg flex flex-col justify-between shrink-0"
            >
              <div className="space-y-5">
                {/* Header title */}
                <div className="flex items-start justify-between border-b border-ambient-grey/20 pb-3">
                  <div>
                    <span className="text-[9px] font-extrabold text-brand-primary uppercase tracking-wider">Active Selection</span>
                    <h3 className="font-heading font-extrabold text-base text-text-primary mt-0.5">
                      {selectedContainer.tagNumber}
                    </h3>
                    <p className="text-[10px] font-semibold text-shadow-navy/60">Serial: {selectedContainer.containerNumber}</p>
                  </div>
                  <button
                    onClick={() => setSelectedContainer(null)}
                    className="p-1 rounded-lg hover:bg-surface-bg text-shadow-navy/50 hover:text-shadow-navy"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Location path router display */}
                <div className="space-y-2">
                  <span className="text-[9px] font-bold text-shadow-navy/50 uppercase tracking-wider">Yard Path Mapping</span>
                  <div className="flex items-center space-x-1.5 text-[10px] font-bold text-shadow-navy overflow-x-auto py-1 scrollbar-none">
                    <span className="bg-surface-bg px-1.5 py-0.5 rounded border border-ambient-grey/30">PORT</span>
                    <ArrowRight className="w-3 h-3 text-shadow-navy/40 shrink-0" />
                    <span className="bg-brand-primary/10 text-brand-primary px-1.5 py-0.5 rounded border border-brand-primary/10">
                      YARD {selectedContainer.yard}
                    </span>
                    <ArrowRight className="w-3 h-3 text-shadow-navy/40 shrink-0" />
                    <span className="bg-brand-primary/15 text-brand-primary px-1.5 py-0.5 rounded border border-brand-primary/10">
                      {selectedContainer.block}
                    </span>
                    <ArrowRight className="w-3 h-3 text-shadow-navy/40 shrink-0" />
                    <span className="bg-brand-secondary/15 text-brand-secondary px-1.5 py-0.5 rounded border-brand-secondary/10">
                      R{selectedContainer.row}S{selectedContainer.slot}
                    </span>
                  </div>
                </div>

                {/* Parameters specs */}
                <div className="grid grid-cols-2 gap-y-3.5 text-xs font-semibold text-text-primary">
                  <div>
                    <span className="text-[9px] text-shadow-navy/50 block font-bold uppercase">Status</span>
                    <span className={`inline-block mt-0.5 px-2 py-0.5 rounded-full text-[9px] font-extrabold ${
                      selectedContainer.status === "IN_YARD" ? "bg-brand-primary/10 text-brand-primary" :
                      selectedContainer.status === "READY_TO_DEPART" ? "bg-emerald-100 text-emerald-800" :
                      selectedContainer.status === "DELAYED" ? "bg-rose-100 text-rose-800" :
                      "bg-shadow-navy/10 text-shadow-navy"
                    }`}>
                      {selectedContainer.status.replace(/_/g, " ")}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-shadow-navy/50 block font-bold uppercase">Priority</span>
                    <span className={`font-extrabold ${
                      selectedContainer.priority === "HIGH" ? "text-rose-600" :
                      selectedContainer.priority === "MEDIUM" ? "text-brand-secondary" :
                      "text-shadow-navy/60"
                    }`}>
                      {selectedContainer.priority}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[9px] text-shadow-navy/50 block font-bold uppercase">Destination Port</span>
                    <span>{selectedContainer.destination}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[9px] text-shadow-navy/50 block font-bold uppercase">Customer Logistics</span>
                    <span className="truncate block">{selectedContainer.customer}</span>
                  </div>
                </div>
              </div>

              {/* Action Operations CTAs */}
              <div className="pt-4 border-t border-ambient-grey/20 space-y-2 mt-5">
                {selectedContainer.status === "IN_YARD" ? (
                  <button
                    onClick={handleSimulate}
                    disabled={simulationState !== null}
                    className="w-full py-2.5 bg-brand-primary hover:bg-brand-secondary text-white font-bold rounded-lg text-xs shadow-md shadow-brand-primary/10 flex items-center justify-center transition-colors disabled:opacity-50"
                  >
                    <Truck className="w-3.5 h-3.5 mr-2" />
                    Simulate Movement (Exit)
                  </button>
                ) : simulationState === "MOVING_TO_GATE" || simulationState === "AT_GATE" ? (
                  <div className="text-center py-2 bg-brand-primary/10 text-brand-primary text-xs font-bold rounded-lg border border-brand-primary/20 animate-pulse">
                    🚚 Simulation in progress...
                  </div>
                ) : (
                  <div className="text-center py-2 bg-slate-100 text-slate-500 text-xs font-bold rounded-lg border border-slate-200">
                    Simulation Completed
                  </div>
                )}

                <button
                  onClick={() => navigate(`/containers/${selectedContainer.tagNumber}`)}
                  className="w-full py-2.5 bg-white border border-ambient-grey hover:border-brand-primary text-shadow-navy font-bold rounded-lg text-xs transition-colors flex items-center justify-center"
                >
                  View Details Page
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="w-full lg:w-80 bg-white border border-ambient-grey/50 rounded-xl p-6 shadow-md flex flex-col justify-center items-center text-center shrink-0">
              <MapPin className="w-10 h-10 text-brand-secondary/40 mb-3 animate-bounce" />
              <h3 className="font-heading font-extrabold text-sm text-text-primary">Inspect Coordinates</h3>
              <p className="text-xs text-shadow-navy/70 mt-1 max-w-xs">
                Select any container mesh directly in the 3D yard or search Tag numbers in the bar above.
              </p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
export default DigitalYardPage;
