import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Boxes, 
  Map, 
  PlusCircle, 
  Activity, 
  LogOut, 
  Anchor
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export const Sidebar: React.FC = () => {
  const { employee, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/containers", label: "Containers", icon: Boxes },
    { to: "/digital-yard", label: "Digital Yard", icon: Map },
    { to: "/add-container", label: "Register Container", icon: PlusCircle },
    { to: "/activity", label: "Activity Log", icon: Activity },
  ];

  return (
    <aside className="w-64 bg-white border-r border-ambient-grey/50 flex flex-col h-screen sticky top-0">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 border-b border-ambient-grey/50 bg-gradient-to-r from-brand-primary to-brand-secondary">
        <div className="flex items-center space-x-2 text-white">
          <Anchor className="w-6 h-6 animate-pulse" />
          <span className="font-heading font-bold text-lg tracking-wider">PORTSYNC</span>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? "bg-brand-primary text-white shadow-md shadow-brand-primary/20"
                    : "text-shadow-navy hover:bg-accent-light/10 hover:text-brand-primary"
                }`
              }
            >
              <Icon className="w-5 h-5 mr-3 shrink-0 group-hover:scale-105 transition-transform duration-200" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      {/* User Info / Profile Info */}
      {employee && (
        <div className="p-4 border-t border-ambient-grey/50 bg-surface-bg/50">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary font-bold text-sm">
              {employee.name.split(" ").map(n => n[0]).join("")}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-text-primary truncate">{employee.name}</p>
              <p className="text-xs text-shadow-navy truncate font-medium">{employee.role}</p>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center px-4 py-2 border border-shadow-navy/20 text-shadow-navy rounded-lg text-xs font-semibold hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors duration-200"
          >
            <LogOut className="w-3.5 h-3.5 mr-2" />
            Sign Out
          </button>
        </div>
      )}
    </aside>
  );
};
export default Sidebar;
