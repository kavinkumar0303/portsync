import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useContainers } from "../context/ContainerContext";
import { Container, ContainerStatus, Priority } from "../types/container";
import { Search, Filter, RefreshCw, Eye, MapPin, CheckCircle, Clock, AlertTriangle, Compass, Anchor } from "lucide-react";

export const ContainersPage: React.FC = () => {
  const { containers, setSelectedContainer } = useContainers();
  const navigate = useNavigate();

  // Filter states
  const [searchVal, setSearchVal] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [yardFilter, setYardFilter] = useState<string>("ALL");
  const [priorityFilter, setPriorityFilter] = useState<string>("ALL");

  const handleResetFilters = () => {
    setSearchVal("");
    setStatusFilter("ALL");
    setYardFilter("ALL");
    setPriorityFilter("ALL");
  };

  const handleLocate = (container: Container) => {
    setSelectedContainer(container);
    navigate("/digital-yard");
  };

  const handleViewDetails = (tagNumber: string) => {
    navigate(`/containers/${tagNumber}`);
  };

  // Filter logic
  const filteredContainers = useMemo(() => {
    return containers.filter((c) => {
      // Search matching
      const matchesSearch =
        c.tagNumber.toUpperCase().includes(searchVal.trim().toUpperCase()) ||
        c.containerNumber.toUpperCase().includes(searchVal.trim().toUpperCase()) ||
        c.destination.toUpperCase().includes(searchVal.trim().toUpperCase()) ||
        c.customer.toUpperCase().includes(searchVal.trim().toUpperCase());

      // Status matching
      const matchesStatus = statusFilter === "ALL" || c.status === statusFilter;

      // Yard matching
      const matchesYard = yardFilter === "ALL" || c.yard === yardFilter;

      // Priority matching
      const matchesPriority = priorityFilter === "ALL" || c.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesYard && matchesPriority;
    });
  }, [containers, searchVal, statusFilter, yardFilter, priorityFilter]);

  // Badge stylings helper
  const getStatusBadge = (status: ContainerStatus) => {
    switch (status) {
      case "IN_YARD":
        return <span className="bg-brand-primary/10 text-brand-primary px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center w-fit"><Anchor className="w-3 h-3 mr-1" />IN YARD</span>;
      case "READY_TO_DEPART":
        return <span className="bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center w-fit"><CheckCircle className="w-3 h-3 mr-1" />READY</span>;
      case "DELAYED":
        return <span className="bg-rose-100 text-rose-800 px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center w-fit"><AlertTriangle className="w-3 h-3 mr-1" />DELAYED</span>;
      case "INCOMING":
        return <span className="bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center w-fit"><Clock className="w-3 h-3 mr-1" />INCOMING</span>;
      case "IN_TRANSIT":
        return <span className="bg-purple-100 text-purple-800 px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center w-fit"><Compass className="w-3 h-3 mr-1" />TRANSIT</span>;
      case "DELIVERED":
        return <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center w-fit">DELIVERED</span>;
      default:
        return <span className="bg-ambient-grey/20 text-shadow-navy px-2.5 py-1 rounded-full text-[10px] font-extrabold">{status}</span>;
    }
  };

  const getPriorityBadge = (priority: Priority) => {
    switch (priority) {
      case "HIGH":
        return <span className="text-rose-600 font-extrabold text-xs">🔴 HIGH</span>;
      case "MEDIUM":
        return <span className="text-brand-secondary font-extrabold text-xs">🟡 MEDIUM</span>;
      case "LOW":
        return <span className="text-shadow-navy/60 font-semibold text-xs">⚪ LOW</span>;
      default:
        return <span className="text-text-primary text-xs">{priority}</span>;
    }
  };

  return (
    <div className="space-y-6 select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="font-heading font-extrabold text-3xl text-text-primary">Container Management</h1>
          <p className="text-sm text-shadow-navy/70 mt-1">Review, filter, and inspect registered cargo container registries.</p>
        </div>
        <button
          onClick={() => navigate("/add-container")}
          className="px-4 py-2.5 bg-brand-primary hover:bg-brand-secondary text-white font-bold rounded-lg text-sm shadow-md shadow-brand-primary/10 transition-colors self-start"
        >
          Register New Container
        </button>
      </div>

      {/* Search and Filters Toolbar */}
      <div className="bg-white border border-ambient-grey/50 rounded-xl p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Search query */}
          <div className="relative lg:col-span-2">
            <input
              type="text"
              placeholder="Search Tag, Serial, Destination..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-surface-bg border border-ambient-grey rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary placeholder:text-shadow-navy/40 text-text-primary font-medium"
            />
            <Search className="w-4 h-4 text-shadow-navy/40 absolute left-3.5 top-3" />
          </div>

          {/* Status filter */}
          <div className="flex items-center space-x-2">
            <Filter className="w-3.5 h-3.5 text-shadow-navy/50 shrink-0" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full py-2 px-3 bg-surface-bg border border-ambient-grey rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-primary text-shadow-navy"
            >
              <option value="ALL">All Statuses</option>
              <option value="INCOMING">Incoming</option>
              <option value="IN_YARD">In Yard</option>
              <option value="READY_TO_DEPART">Ready to Depart</option>
              <option value="IN_TRANSIT">In Transit</option>
              <option value="DELIVERED">Delivered</option>
              <option value="DELAYED">Delayed</option>
            </select>
          </div>

          {/* Yard Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="w-3.5 h-3.5 text-shadow-navy/50 shrink-0" />
            <select
              value={yardFilter}
              onChange={(e) => setYardFilter(e.target.value)}
              className="w-full py-2 px-3 bg-surface-bg border border-ambient-grey rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-primary text-shadow-navy"
            >
              <option value="ALL">All Yards</option>
              <option value="A">Yard A</option>
              <option value="B">Yard B</option>
              <option value="C">Yard C</option>
            </select>
          </div>

          {/* Priority filter */}
          <div className="flex items-center space-x-2">
            <Filter className="w-3.5 h-3.5 text-shadow-navy/50 shrink-0" />
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full py-2 px-3 bg-surface-bg border border-ambient-grey rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-primary text-shadow-navy"
            >
              <option value="ALL">All Priorities</option>
              <option value="HIGH">High Priority</option>
              <option value="MEDIUM">Medium Priority</option>
              <option value="LOW">Low Priority</option>
            </select>
          </div>
        </div>

        {/* Filters Summary & Reset */}
        <div className="flex justify-between items-center text-xs font-bold border-t border-ambient-grey/20 pt-3 text-shadow-navy/70">
          <span>Displaying {filteredContainers.length} containers of {containers.length} total records</span>
          <button
            onClick={handleResetFilters}
            className="text-brand-primary hover:text-brand-secondary flex items-center space-x-1"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reset Filters</span>
          </button>
        </div>
      </div>

      {/* Containers Table Panel */}
      <div className="bg-white border border-ambient-grey/50 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-bg text-shadow-navy border-b border-ambient-grey/40 text-[10px] font-bold tracking-wider uppercase">
                <th className="px-6 py-4">Tag Number</th>
                <th className="px-6 py-4">Container Serial</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Yard Location</th>
                <th className="px-6 py-4">Destination</th>
                <th className="px-6 py-4">Priority</th>
                <th className="px-6 py-4">Arrival Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ambient-grey/30 text-xs font-semibold text-text-primary">
              {filteredContainers.length > 0 ? (
                filteredContainers.map((container) => (
                  <tr key={container.tagNumber} className="hover:bg-accent-light/5 transition-colors">
                    <td className="px-6 py-4 text-brand-primary font-bold">{container.tagNumber}</td>
                    <td className="px-6 py-4 text-shadow-navy">{container.containerNumber}</td>
                    <td className="px-6 py-4">{getStatusBadge(container.status)}</td>
                    <td className="px-6 py-4">
                      {container.status === "IN_TRANSIT" || container.status === "DELIVERED" ? (
                        <span className="text-shadow-navy/40 font-medium italic">Transit / Out bounds</span>
                      ) : (
                        <span className="flex items-center text-shadow-navy">
                          <MapPin className="w-3.5 h-3.5 mr-1 text-brand-secondary shrink-0" />
                          Yard {container.yard} / {container.block} / R0{container.row} / S0{container.slot}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-text-primary">{container.destination}</td>
                    <td className="px-6 py-4">{getPriorityBadge(container.priority)}</td>
                    <td className="px-6 py-4 font-medium text-shadow-navy/70">
                      {new Date(container.arrivalTime).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleViewDetails(container.tagNumber)}
                          className="p-1.5 border border-ambient-grey text-shadow-navy hover:text-brand-primary hover:border-brand-primary rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {container.status !== "IN_TRANSIT" && container.status !== "DELIVERED" && (
                          <button
                            onClick={() => handleLocate(container)}
                            className="px-2.5 py-1.5 bg-brand-primary/10 text-brand-primary hover:bg-brand-primary hover:text-white rounded-lg text-[10px] font-bold transition-all"
                            title="Locate in 3D Yard"
                          >
                            Locate
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-shadow-navy/60 font-semibold">
                    No containers found matching active filter configurations.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default ContainersPage;
