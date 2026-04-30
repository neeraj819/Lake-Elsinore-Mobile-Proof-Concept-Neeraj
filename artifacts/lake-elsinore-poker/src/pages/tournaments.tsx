import { tournamentsData } from "@/lib/mockData";
import { Calendar as CalendarIcon, Trophy, Layers } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Tournaments() {
  const [registered, setRegistered] = useState<string | null>(null);

  return (
    <div className="p-4 flex flex-col min-h-full">
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-white mb-2">Tournaments</h2>
        <p className="text-sm text-muted-foreground">Upcoming events and series.</p>
      </div>

      <div className="space-y-4 pb-8">
        {tournamentsData.map((t) => (
          <div key={t.id} className="bg-card border border-border rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-border/50">
              <div className="flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-wider mb-2">
                <CalendarIcon className="w-3.5 h-3.5" />
                {t.date}
              </div>
              <h3 className="text-xl font-serif text-white mb-1">{t.title}</h3>
              <p className="text-muted-foreground text-sm">{t.prizePool}</p>
            </div>
            
            <div className="bg-background/50 p-5">
              <div className="grid grid-cols-3 gap-4 mb-5">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Buy-in</p>
                  <p className="font-medium text-white">{t.buyIn}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Starting Chips</p>
                  <p className="font-medium text-white">{t.chips}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Levels</p>
                  <p className="font-medium text-white">{t.levels}</p>
                </div>
              </div>

              {registered === t.id ? (
                <div className="w-full py-3 rounded-xl bg-green-500/10 border border-green-500/30 text-green-500 font-medium flex items-center justify-center gap-2">
                  <Check className="w-5 h-5" />
                  Interest Submitted
                </div>
              ) : (
                <button 
                  onClick={() => setRegistered(t.id)}
                  className="w-full py-3 rounded-xl bg-white text-black font-semibold hover:bg-white/90 transition-colors"
                >
                  Register Interest
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
