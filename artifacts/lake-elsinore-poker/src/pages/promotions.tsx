import { promotionsData } from "@/lib/mockData";
import { Sparkles, ArrowUpRight } from "lucide-react";

const tones = ["blood", "gold", "navy", "bone", "navy"] as const;

export default function Promotions() {
  return (
    <div className="flex flex-col min-h-full">
      <div className="px-5 pt-6 pb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="rule-gold h-[2px] w-8" />
          <p className="eyebrow text-[hsl(var(--gold))]">The Offers</p>
        </div>
        <h2 className="font-serif text-5xl text-white leading-[0.95] tracking-tight">
          Live<br /><em className="italic font-normal text-[hsl(var(--gold))]">Promotions.</em>
        </h2>
      </div>

      <div className="px-5 space-y-3 pb-8">
        {promotionsData.map((promo, i) => {
          const tone = tones[i % tones.length];
          const toneClass = {
            blood: "tile-blood",
            gold: "tile-gold",
            navy: "tile-navy",
            bone: "tile-bone"
          }[tone];
          const isLight = tone === "gold" || tone === "bone";

          return (
            <article key={promo.id} className={`${toneClass} relative overflow-hidden`}>
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <span className={`font-mono text-xs ${isLight ? "opacity-60" : "opacity-70"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider ${isLight ? "" : "opacity-90"}`}>
                    <Sparkles className="w-3.5 h-3.5" />
                    {promo.time}
                  </div>
                </div>

                <h3 className="font-serif text-3xl leading-[1] mb-3">{promo.title}</h3>
                <p className={`text-sm leading-relaxed mb-6 ${isLight ? "opacity-80" : "opacity-90"} max-w-[90%]`}>
                  {promo.description}
                </p>

                <div className={`flex items-center justify-between pt-4 border-t ${isLight ? "border-black/15" : "border-white/15"}`}>
                  <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">{promo.eligibility}</span>
                  <ArrowUpRight className="w-5 h-5 opacity-70" strokeWidth={2.5} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
