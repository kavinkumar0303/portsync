import React, { useState } from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { Bell, Search, Menu, X, ArrowLeft, ShieldAlert } from "lucide-react";
import { Sidebar } from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";
import { useContainers } from "../context/ContainerContext";
import { motion, AnimatePresence } from "framer-motion";

export const MainLayout: React.FC = () => {
  const { employee } = useAuth();
  const { searchQuery, searchContainer, clearSearch, activityLogs } = useContainers();
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearch.trim()) {
      searchContainer(localSearch);
      navigate("/dashboard"); // Redirect to dashboard to see results if not there
    }
  };

  const selectNotification = (tagNumber: string) => {
    searchContainer(tagNumber);
    setShowNotifications(false);
    navigate("/dashboard");
  };

  // Get some mock alerts for notifications (the last 4 logs)
  const recentLogs = activityLogs.slice(0, 4);

  return (
    <div className="flex h-screen bg-surface-bg overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
              className="relative flex flex-col w-64 bg-white h-full"
            >
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-lg hover:bg-surface-bg text-shadow-navy"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <Sidebar />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-ambient-grey/50 flex items-center justify-between px-6 z-30 shrink-0">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 -ml-2 rounded-lg hover:bg-surface-bg text-shadow-navy lg:hidden"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:block">
              {location.pathname !== "/dashboard" ? (
                <button
                  onClick={() => navigate(-1)}
                  className="flex items-center text-xs font-semibold text-brand-secondary hover:text-brand-primary transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  Back
                </button>
              ) : (
                <div className="text-xs font-semibold text-shadow-navy uppercase tracking-wider">
                  Terminal Terminal 1 Yard Operations
                </div>
              )}
            </div>
          </div>

          {/* Quick Search */}
          <form onSubmit={handleSearchSubmit} className="max-w-md w-full mx-4 hidden md:block">
            <div className="relative">
              <input
                type="text"
                placeholder="Quick Search (e.g. PS-2026-001245)"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-1.5 bg-surface-bg border border-ambient-grey/50 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary placeholder:text-shadow-navy/40 text-text-primary transition-all font-medium"
              />
              <Search className="w-4 h-4 text-shadow-navy/40 absolute left-3.5 top-2.5" />
            </div>
          </form>

          {/* User actions */}
          <div className="flex items-center space-x-4">
            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className={`p-2 rounded-lg text-shadow-navy transition-colors relative ${
                  showNotifications ? "bg-surface-bg text-brand-primary" : "hover:bg-surface-bg"
                }`}
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-primary rounded-full ring-2 ring-white animate-pulse"></span>
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <>
                    <div 
                      className="fixed inset-0 z-30" 
                      onClick={() => setShowNotifications(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-80 bg-white border border-ambient-grey/50 rounded-xl shadow-xl z-40 overflow-hidden"
                    >
                      <div className="p-3 border-b border-ambient-grey/50 bg-surface-bg flex items-center justify-between">
                        <span className="text-xs font-bold text-text-primary uppercase tracking-wider">Live System Logs</span>
                        <span className="text-[10px] bg-brand-primary/10 text-brand-primary px-1.5 py-0.5 rounded-full font-bold">
                          4 Active
                        </span>
                      </div>
                      <div className="max-h-72 overflow-y-auto divide-y divide-ambient-grey/20">
                        {recentLogs.map((log) => (
                          <button
                            key={log.id}
                            onClick={() => selectNotification(log.tagNumber)}
                            className="w-full text-left p-3 hover:bg-accent-light/10 transition-colors flex space-x-2.5 items-start"
                          >
                            <div className="w-6 h-6 rounded-full bg-brand-secondary/15 flex items-center justify-center text-brand-primary text-xs shrink-0 mt-0.5">
                              {log.action === "PORT_ENTRY" ? "📥" : log.action === "PRIORITY_CHANGE" ? "⚠️" : "⚙️"}
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-text-primary truncate">
                                {log.tagNumber} ({log.action.replace(/_/g, " ")})
                              </p>
                              <p className="text-[10px] text-shadow-navy/80 line-clamp-2 mt-0.5">
                                {log.details}
                              </p>
                              <span className="text-[9px] text-shadow-navy/50 font-medium block mt-1">
                                {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                      <div className="p-2 border-t border-ambient-grey/50 text-center">
                        <Link
                          to="/activity"
                          onClick={() => setShowNotifications(false)}
                          className="text-[11px] text-brand-primary hover:text-brand-secondary font-bold block"
                        >
                          View All Activity Timeline
                        </Link>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Micro avatar */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-brand-secondary text-white font-bold text-xs flex items-center justify-center">
                {employee?.name ? employee.name[0] : "O"}
              </div>
              <span className="text-xs font-bold text-text-primary hidden sm:inline-block">
                {employee?.name || "Operator"}
              </span>
            </div>
          </div>
        </header>

        {/* Content Outlet Panel */}
        <main className="flex-1 overflow-y-auto relative p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
export default MainLayout;
