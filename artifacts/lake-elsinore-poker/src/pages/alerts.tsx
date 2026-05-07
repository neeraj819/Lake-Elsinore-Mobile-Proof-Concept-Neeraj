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
    <div className="flex flex-col min-h-full">
      <div className="px-5 pt-6 pb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="rule-gold h-[2px] w-8" />
          <p className="eyebrow text-[hsl(var(--gold))]">The Signals</p>
        </div>
        <h2 className="font-serif text-5xl text-white leading-[0.95] tracking-tight">
          Smart<br /><em className="italic font-normal text-[hsl(var(--gold))]">Alerts.</em>
        </h2>
        <p className="text-sm text-muted-foreground mt-3">Get pinged when seats open or lists move.</p>
      </div>

      <div className="px-5 mb-8">
        <div className="flex items-baseline gap-3 mb-3">
          <span className="font-mono text-xs text-[hsl(var(--gold))]">01</span>
          <div className="rule-gold h-[2px] w-6 mb-1" />
          <h3 className="font-serif text-xl text-white">Subscriptions</h3>
        </div>
        <div className="bg-card">
          {toggleConfigs.map((config, i) => (
            <div
              key={config.id}
              className={`flex items-center justify-between px-5 py-4 ${i !== toggleConfigs.length - 1 ? 'border-b border-border/50' : ''}`}
            >
              <span className="font-medium text-white">{config.label}</span>
              <button
                onClick={() => toggleAlert(config.id)}
                className={`w-12 h-6 transition-colors relative ${alerts[config.id] ? 'bg-[hsl(var(--gold))]' : 'bg-muted'}`}
                aria-label={`Toggle ${config.label}`}
              >
                <motion.div
                  layout
                  initial={false}
                  animate={{ x: alerts[config.id] ? 24 : 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="w-5 h-5 bg-black absolute top-0.5"
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 pb-8">
        <div className="flex items-baseline gap-3 mb-3">
          <span className="font-mono text-xs text-[hsl(var(--gold))]">02</span>
          <div className="rule-gold h-[2px] w-6 mb-1" />
          <h3 className="font-serif text-xl text-white">Recent Activity</h3>
        </div>
        <div className="space-y-2">
          {alertsFeed.map((alert) => (
            <div key={alert.id} className="bg-card border-l-4 border-[hsl(var(--blood))] p-4 flex gap-4 items-start">
              <Bell className="w-5 h-5 text-[hsl(var(--gold))] mt-0.5 shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-white font-medium mb-1.5">{alert.text}</p>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground uppercase tracking-wider font-medium">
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
