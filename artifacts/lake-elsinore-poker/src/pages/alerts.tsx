import { useAppState } from "@/lib/AppStateContext";
import { alertsFeed } from "@/lib/mockData";
import { Bell, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function Alerts() {
  const { alerts, toggleAlert } = useAppState();

  const toggleConfigs = [
    { id: "1-2-nlh", label: "1/2 NL Hold'em" },
    { id: "2-5-nlh", label: "2/5 NL Hold'em" },
    { id: "5-10-nlh", label: "5/10 NL Hold'em" },
    { id: "plo", label: "PLO Games" },
    { id: "tournaments", label: "Tournaments" },
  ];

  return (
    <div className="p-4 flex flex-col min-h-full">
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-white mb-2">Smart Alerts</h2>
        <p className="text-sm text-muted-foreground">Get notified when seats open or lists move.</p>
      </div>

      <div className="bg-card border border-border rounded-2xl p-1 mb-8">
        {toggleConfigs.map((config, i) => (
          <div 
            key={config.id} 
            className={`flex items-center justify-between p-4 ${i !== toggleConfigs.length - 1 ? 'border-b border-border/50' : ''}`}
          >
            <span className="font-medium text-white">{config.label}</span>
            <button 
              onClick={() => toggleAlert(config.id)}
              className={`w-12 h-6 rounded-full transition-colors relative ${alerts[config.id] ? 'bg-primary' : 'bg-muted'}`}
            >
              <motion.div 
                layout
                initial={false}
                animate={{ x: alerts[config.id] ? 24 : 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm"
              />
            </button>
          </div>
        ))}
      </div>

      <div className="mb-4">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {alertsFeed.map((alert) => (
            <div key={alert.id} className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-1">
                <Bell className="w-4 h-4 text-primary" />
              </div>
              <div className="bg-card border border-border rounded-xl p-3 flex-1">
                <p className="text-sm text-white mb-1">{alert.text}</p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {alert.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
