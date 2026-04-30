import { useState } from "react";
import { tablesData } from "@/lib/mockData";
import { Users } from "lucide-react";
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
    <div className="flex flex-col min-h-full">
      {/* Editorial header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="rule-gold h-[2px] w-8" />
          <p className="eyebrow text-[hsl(var(--gold))]">Live Floor</p>
        </div>
        <h2 className="font-serif text-5xl text-white leading-[0.95] tracking-tight mb-2">
          The<br /><em className="italic font-normal text-[hsl(var(--gold))]">Tables.</em>
        </h2>
        <p className="text-sm text-muted-foreground mt-3">{filteredTables.length} active · updated live</p>
      </div>

      {/* Filter chips */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2 px-5 pb-5">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`whitespace-nowrap px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
              activeFilter === f
                ? "bg-[hsl(var(--gold))] text-black"
                : "bg-card border border-border text-muted-foreground hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="px-5 space-y-2 pb-8">
        {filteredTables.map((table, i) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            key={table.id}
            className="bg-card border-l-4 border-[hsl(var(--gold))] flex items-center justify-between p-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[hsl(var(--navy))] flex items-center justify-center">
                <span className="font-serif text-2xl text-[hsl(var(--gold))]">{table.number}</span>
              </div>
              <div>
                <h3 className="font-serif text-xl text-white leading-tight">{table.game}</h3>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground uppercase tracking-wider font-medium">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {table.players}/9
                  </span>
                </div>
              </div>
            </div>

            <div className="text-right">
              <StatusPill status={table.status} seatsOpen={table.seatsOpen} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function StatusPill({ status, seatsOpen }: { status: string; seatsOpen: number }) {
  if (status === "Open") {
    return (
      <div className="bg-[hsl(var(--gold))] text-black px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider">
        {seatsOpen} {seatsOpen === 1 ? "Seat" : "Seats"} Open
      </div>
    );
  }
  if (status === "Starting Soon") {
    return (
      <div className="bg-[hsl(var(--bone))] text-black px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider">
        Starting Soon
      </div>
    );
  }
  return (
    <div className="bg-[hsl(var(--blood))] text-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider">
      Full
    </div>
  );
}
