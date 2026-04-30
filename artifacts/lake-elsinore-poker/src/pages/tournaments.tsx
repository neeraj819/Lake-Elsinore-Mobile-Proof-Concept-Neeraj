import { tournamentsData } from "@/lib/mockData";
import { Calendar as CalendarIcon, Check, ArrowUpRight } from "lucide-react";
import { useState } from "react";

export default function Tournaments() {
  const [registered, setRegistered] = useState<string | null>(null);

  return (
    <div className="flex flex-col min-h-full">
      <div className="px-5 pt-6 pb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="rule-gold h-[2px] w-8" />
          <p className="eyebrow text-[hsl(var(--gold))]">The Calendar</p>
        </div>
        <h2 className="font-serif text-5xl text-white leading-[0.95] tracking-tight">
          Upcoming<br /><em className="italic font-normal text-[hsl(var(--gold))]">Events.</em>
        </h2>
      </div>

      <div className="px-5 space-y-4 pb-8">
        {tournamentsData.map((t, i) => {
          const num = String(i + 1).padStart(2, "0");
          return (
            <article key={t.id} className="bg-[hsl(var(--navy))] overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <span className="font-mono text-xs text-[hsl(var(--gold))]">{num}</span>
                  <div className="flex items-center gap-2 text-[hsl(var(--gold))] text-[10px] font-bold uppercase tracking-wider">
                    <CalendarIcon className="w-3.5 h-3.5" />
                    {t.date}
                  </div>
                </div>
                <h3 className="font-serif text-3xl text-white leading-[1] mb-1">{t.title}</h3>
                <p className="text-[hsl(var(--gold))] text-sm font-mono mt-2">{t.prizePool}</p>

                <div className="grid grid-cols-3 gap-4 mt-6 pt-5 border-t border-white/10">
                  <Stat label="Buy-in" value={t.buyIn} />
                  <Stat label="Chips" value={t.chips} />
                  <Stat label="Levels" value={t.levels} />
                </div>
              </div>

              {registered === t.id ? (
                <div className="bg-[hsl(var(--bone))] text-black px-6 py-4 flex items-center justify-between">
                  <span className="font-bold uppercase text-xs tracking-wider">Interest Submitted</span>
                  <Check className="w-5 h-5" strokeWidth={2.5} />
                </div>
              ) : (
                <button
                  onClick={() => setRegistered(t.id)}
                  className="w-full bg-[hsl(var(--gold))] text-black px-6 py-4 flex items-center justify-between group"
                >
                  <span className="font-bold uppercase text-xs tracking-wider">Register Interest</span>
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.5} />
                </button>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="eyebrow text-white/50 mb-1">{label}</p>
      <p className="font-serif text-lg text-white">{value}</p>
    </div>
  );
}
