import React, { useMemo } from "react";
import { useContainers } from "../context/ContainerContext";
import { Clock, RefreshCw, Layers, MapPin, CheckCircle, AlertTriangle } from "lucide-react";

export const ActivityPage: React.FC = () => {
  const { activityLogs, containers } = useContainers();

  // Group activity logs by Date to make the timeline look gorgeous
  const groupedLogs = useMemo(() => {
    const groups: { [key: string]: typeof activityLogs } = {};
    activityLogs.forEach((log) => {
      const dateStr = new Date(log.timestamp).toLocaleDateString([], {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      if (!groups[dateStr]) {
        groups[dateStr] = [];
      }
      groups[dateStr].push(log);
    });
    return groups;
  }, [activityLogs]);

  const getActionEmoji = (action: string) => {
    switch (action) {
      case "PORT_ENTRY":
        return "📥";
      case "YARD_PLACEMENT":
        return "⚓";
      case "LOCATION_UPDATE":
        return "📍";
      case "PRIORITY_CHANGE":
        return "⚠️";
      case "STATUS_UPDATE":
        return "⚙️";
      case "SIMULATE_START":
        return "🚚";
      case "SIMULATE_EXIT":
        return "📤";
      default:
        return "⚙️";
    }
  };

  return (
    <div className="space-y-6 select-none max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-heading font-extrabold text-3xl text-text-primary">Port Operations Timeline</h1>
          <p className="text-sm text-shadow-navy/70 mt-1">Real-time system events, status changes, and physical movement logs.</p>
        </div>
      </div>

      {/* Timeline Wrapper */}
      <div className="bg-white border border-ambient-grey/50 rounded-xl p-6 sm:p-8 shadow-sm space-y-8">
        {Object.keys(groupedLogs).length > 0 ? (
          Object.keys(groupedLogs).map((date) => (
            <div key={date} className="space-y-4">
              {/* Date Header banner */}
              <div className="flex items-center space-x-3">
                <span className="text-xs font-bold text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-full uppercase tracking-wider">
                  {date}
                </span>
                <div className="flex-1 border-t border-ambient-grey/30"></div>
              </div>

              {/* Day logs list */}
              <div className="relative border-l-2 border-ambient-grey/30 ml-4 pl-6 space-y-6">
                {groupedLogs[date].map((log) => {
                  const logTime = new Date(log.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  });
                  return (
                    <div key={log.id} className="relative group">
                      {/* Timeline dot */}
                      <span className="absolute -left-[32px] top-1.5 w-3 h-3 rounded-full bg-white border-2 border-brand-primary ring-4 ring-brand-primary/10 group-hover:scale-110 transition-transform duration-200"></span>

                      <div className="space-y-1">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3">
                          <span className="text-xs font-bold text-shadow-navy/50">{logTime}</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">{getActionEmoji(log.action)}</span>
                            <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">
                              {log.action.replace(/_/g, " ")}
                            </span>
                            <span className="text-[10px] bg-surface-bg border border-ambient-grey/40 text-shadow-navy px-1.5 py-0.5 rounded font-bold">
                              {log.tagNumber}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm font-semibold text-text-primary mt-1">
                          {log.details}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-shadow-navy/50 font-semibold italic text-sm">
            No system activity logged yet.
          </div>
        )}
      </div>
    </div>
  );
};
export default ActivityPage;
