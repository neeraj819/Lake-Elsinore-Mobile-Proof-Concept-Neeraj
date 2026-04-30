import { useState } from "react";
import { tablesData } from "@/lib/mockData";
import { Users, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

const filters = ["All", "No Limit", "PLO", "Limit", "Tournaments"];

export default function Tables() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredTables = tablesData.filter((t) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "No Limit" && t.game.includes("NL")) return true;
    if (activeFilter === "PLO" && t.game.includes("PLO")) return true;
    if (activeFilter === "Limit" && t.game === "4/8 Limit") return true;
    if (activeFilter === "Tournaments" && t.game.includes("Tournament")) return true;
    return false;
  });

  return (
    <div className="p-4 flex flex-col min-h-full">
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-white mb-2">Live Tables</h2>
        <p className="text-sm text-muted-foreground">Real-time floor status.</p>
      </div>

      <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-6 pb-1">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeFilter === f 
                ? "bg-primary text-primary-foreground" 
                : "bg-card border border-border text-muted-foreground hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-3 pb-8">
        {filteredTables.map((table, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            key={table.id} 
            className="bg-card border border-border rounded-2xl p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary border border-border flex items-center justify-center">
                <span className="font-serif text-lg text-white">{table.number}</span>
              </div>
              <div>
                <h3 className="font-medium text-white text-lg">{table.game}</h3>
                <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {table.players}/9 Seated
                  </span>
                </div>
              </div>
            </div>
            
            <div className="text-right">
              {table.status === "Open" ? (
                <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-green-500/10 text-green-500 text-xs font-semibold">
                  {table.seatsOpen} Seats
                </div>
              ) : table.status === "Starting Soon" ? (
                <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                  Starting
                </div>
              ) : (
                <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                  Full
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
