import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useContainers } from "../context/ContainerContext";
import { 
  Search, 
  Boxes, 
  ArrowRight, 
  Anchor, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  MapPin, 
  Calendar, 
  User, 
  Compass,
  ArrowUpRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Dashboard: React.FC = () => {
  const { 
    searchQuery, 
    searchResult, 
    searchError, 
    searchContainer, 
    clearSearch,
    setSelectedContainer,
    activityLogs,
    containers
  } = useContainers();

  const [inputVal, setInputVal] = useState(searchQuery);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      searchContainer(inputVal);
    }
  };

  const handleLocateClick = () => {
    if (searchResult) {
      setSelectedContainer(searchResult);
      navigate("/digital-yard");
    }
  };

  // Get dynamic counts from our mock dataset to display alongside the big port-wide statistics
  const dbTotal = containers.length;
  const dbYard = containers.filter(c => c.status === "IN_YARD").length;
  const dbTransit = containers.filter(c => c.status === "IN_TRANSIT").length;
  const dbReady = containers.filter(c => c.status === "READY_TO_DEPART").length;
  const dbDelayed = containers.filter(c => c.status === "DELAYED").length;

  const stats = [
    { label: "TOTAL CONTAINERS", count: "2,450", dbCount: dbTotal, icon: Boxes, color: "text-brand-primary", bg: "bg-brand-primary/10" },
    { label: "IN YARD", count: "1,680", dbCount: dbYard, icon: Anchor, color: "text-brand-secondary", bg: "bg-brand-secondary/10" },
    { label: "IN TRANSIT", count: "420", dbCount: dbTransit, icon: Compass, color: "text-brand-secondary", bg: "bg-brand-secondary/5" },
    { label: "READY TO DEPART", count: "280", dbCount: dbReady, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "ATTENTION REQUIRED", count: "18", dbCount: dbDelayed, icon: AlertTriangle, color: "text-rose-600", bg: "bg-rose-50" }
  ];

  return (
    <div className="space-y-8 select-none">
      {/* Page Header */}
      <div>
        <h1 className="font-heading font-extrabold text-3xl text-text-primary">Port Overview</h1>
        <p className="text-sm text-shadow-navy/70 mt-1">Monitor and locate containers across your port terminal.</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div 
              key={idx}
              className="bg-white border border-ambient-grey/50 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200 relative overflow-hidden flex flex-col justify-between"
            >
              <div className="flex justify-between items-start">
                <p className="text-[10px] font-bold text-shadow-navy/60 tracking-wider uppercase">{stat.label}</p>
                <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-4">
                <p className="font-heading font-extrabold text-2xl text-text-primary">{stat.count}</p>
                <p className="text-[10px] text-shadow-navy/50 font-bold mt-0.5">
                  Operator Database: {stat.dbCount} units
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Search Widget Panel */}
      <div className="bg-white border border-ambient-grey/50 rounded-xl p-6 sm:p-8 shadow-sm">
        <div className="max-w-2xl mx-auto text-center space-y-2 mb-6">
          <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-text-primary">Find Your Container</h2>
          <p className="text-xs sm:text-sm text-shadow-navy/80 font-medium">
            Enter the container Tag Number or Container Serial ID to instantly locate it inside the port.
          </p>
        </div>

        {/* Large Input Form */}
        <form onSubmit={handleSearch} className="max-w-xl mx-auto">
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Enter Tag Number e.g. PS-2026-001245"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-surface-bg border border-ambient-grey rounded-lg text-sm sm:text-base focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary placeholder:text-shadow-navy/30 text-text-primary font-medium"
              />
              <Search className="w-5 h-5 text-shadow-navy/40 absolute left-4 top-3.5" />
              {inputVal && (
                <button
                  type="button"
                  onClick={() => {
                    setInputVal("");
                    clearSearch();
                  }}
                  className="absolute right-4 top-3.5 text-xs font-bold text-shadow-navy/50 hover:text-brand-primary"
                >
                  Clear
                </button>
              )}
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-brand-primary text-white font-bold rounded-lg hover:bg-brand-secondary shadow-md shadow-brand-primary/10 text-sm sm:text-base hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150"
            >
              Locate Container
            </button>
          </div>
        </form>

        {/* Display Search Results inside container */}
        <div className="max-w-xl mx-auto mt-6">
          <AnimatePresence mode="wait">
            {searchResult && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-accent-light/10 border border-brand-primary/20 rounded-xl p-5 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-brand-primary/10 pb-3">
                  <div>
                    <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">Container Found</span>
                    <h3 className="font-heading font-extrabold text-lg text-text-primary mt-0.5">
                      {searchResult.tagNumber}
                    </h3>
                  </div>
                  <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${
                    searchResult.status === "IN_YARD" ? "bg-brand-primary/10 text-brand-primary" :
                    searchResult.status === "READY_TO_DEPART" ? "bg-emerald-100 text-emerald-800" :
                    searchResult.status === "DELAYED" ? "bg-rose-100 text-rose-800" :
                    "bg-shadow-navy/10 text-shadow-navy"
                  }`}>
                    {searchResult.status.replace(/_/g, " ")}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs font-semibold text-text-primary">
                  <div>
                    <span className="text-[10px] text-shadow-navy/50 block font-bold uppercase">Container Number</span>
                    <span>{searchResult.containerNumber}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-shadow-navy/50 block font-bold uppercase">Location Coordinates</span>
                    <span className="flex items-center text-brand-primary font-bold">
                      <MapPin className="w-3.5 h-3.5 mr-1" />
                      Yard {searchResult.yard} / Block {searchResult.block} / Row 0{searchResult.row} / Slot 0{searchResult.slot}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-shadow-navy/50 block font-bold uppercase">Destination</span>
                    <span>{searchResult.destination}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-shadow-navy/50 block font-bold uppercase">Customer Partner</span>
                    <span>{searchResult.customer}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-shadow-navy/50 block font-bold uppercase">Container Size</span>
                    <span>{searchResult.containerType}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-shadow-navy/50 block font-bold uppercase">Operational Priority</span>
                    <span className={`font-bold ${
                      searchResult.priority === "HIGH" ? "text-rose-600" :
                      searchResult.priority === "MEDIUM" ? "text-brand-secondary" :
                      "text-shadow-navy/80"
                    }`}>
                      {searchResult.priority}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-shadow-navy/50 block font-bold uppercase">Arrival Time</span>
                    <span className="flex items-center font-medium">
                      <Calendar className="w-3.5 h-3.5 mr-1 text-shadow-navy/40" />
                      {new Date(searchResult.arrivalTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-shadow-navy/50 block font-bold uppercase">Expected Departure</span>
                    <span className="flex items-center font-medium">
                      <Calendar className="w-3.5 h-3.5 mr-1 text-shadow-navy/40" />
                      {new Date(searchResult.expectedDeparture).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-brand-primary/10 flex justify-end">
                  <button
                    type="button"
                    onClick={handleLocateClick}
                    className="px-4 py-2 bg-brand-primary hover:bg-brand-secondary text-white font-bold rounded-lg text-xs shadow-md shadow-brand-primary/10 flex items-center transition-colors"
                  >
                    <span>View on Digital Yard</span>
                    <ArrowUpRight className="w-4 h-4 ml-1.5" />
                  </button>
                </div>
              </motion.div>
            )}

            {searchError && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl p-4 text-center space-y-1"
              >
                <p className="font-extrabold text-sm uppercase tracking-wider text-rose-700">Container Not Found</p>
                <p className="text-xs font-semibold text-rose-600/80">Please check the Tag Number and try again.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Grid: Activity and Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Logs Feed */}
        <div className="bg-white border border-ambient-grey/50 rounded-xl p-5 shadow-sm lg:col-span-2">
          <h3 className="font-heading font-extrabold text-base text-text-primary mb-4 flex items-center">
            <Clock className="w-4 h-4 mr-2 text-brand-primary" />
            Recent Yard Activity
          </h3>
          <div className="space-y-4 max-h-72 overflow-y-auto pr-2">
            {activityLogs.slice(0, 5).map((log) => (
              <div key={log.id} className="flex space-x-3 items-start border-b border-ambient-grey/20 pb-3 last:border-0 last:pb-0">
                <div className="w-7 h-7 rounded-full bg-surface-bg flex items-center justify-center text-xs shrink-0 mt-0.5 border border-ambient-grey/20">
                  ⚙️
                </div>
                <div>
                  <p className="text-xs font-bold text-text-primary">
                    {log.details}
                  </p>
                  <div className="flex space-x-2 items-center mt-1">
                    <span className="text-[9px] bg-brand-primary/10 text-brand-primary px-1.5 py-0.5 rounded font-bold uppercase">
                      {log.tagNumber}
                    </span>
                    <span className="text-[9px] text-shadow-navy/40 font-semibold">
                      {new Date(log.timestamp).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Operational Tips */}
        <div className="bg-gradient-to-br from-brand-primary to-brand-secondary text-white rounded-xl p-6 shadow-md flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-heading font-extrabold text-base text-white">Operator Quick Start</h3>
            <p className="text-xs text-accent-light leading-relaxed font-semibold">
              PORTSYNC maps container identities directly to physical locations.
            </p>
            <ul className="text-xs text-white/95 space-y-2 list-disc pl-4 font-semibold">
              <li>Tag numbers use format: <code className="bg-white/10 px-1 py-0.5 rounded">PS-2026-XXXXXX</code></li>
              <li>Containers are categorized into Yard Zones A, B, and C.</li>
              <li>Height stacks are generated dynamically based on slot occupancy.</li>
            </ul>
          </div>
          <button 
            onClick={() => navigate("/containers")}
            className="w-full mt-6 py-2.5 bg-white text-brand-primary font-bold rounded-lg text-xs hover:bg-accent-light/10 hover:text-white transition-colors duration-200"
          >
            Manage Container Table
          </button>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
