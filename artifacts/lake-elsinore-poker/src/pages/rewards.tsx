import { Gift, Clock } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import platinumCardUrl from "@/assets/platinum-card.png";

export default function Rewards() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="flex flex-col min-h-full pb-20">
      <div className="px-5 pt-6 pb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="rule-gold h-[2px] w-8" />
          <p className="eyebrow text-[hsl(var(--gold))]">The Card</p>
        </div>
        <h2 className="font-serif text-5xl text-white leading-[0.95] tracking-tight">
          Player<br /><em className="italic font-normal text-[hsl(var(--gold))]">Rewards.</em>
        </h2>
      </div>

      {/* Card hero — actual Platinum member card photo */}
      <div className="mx-5 mb-6 relative overflow-hidden border border-[hsl(var(--gold))]/30 rounded-2xl">
        {/* Layered dark gradient backdrop */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, hsl(220 60% 8%) 0%, hsl(var(--ink)) 45%, hsl(220 50% 6%) 100%)",
          }}
        />
        {/* Soft gold halo behind the card */}
        <div
          aria-hidden
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, hsl(var(--gold) / 0.22) 0%, transparent 60%)",
          }}
        />
        {/* Subtle film-grain texture for depth */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 1.5px)",
            backgroundSize: "10px 10px",
          }}
        />

        {/* Card image — gentle idle float */}
        <div className="relative px-5 pt-6 pb-3 flex items-center justify-center">
          <motion.img
            src={platinumCardUrl}
            alt="Lake Elsinore Casino Platinum Member card"
            className="w-full max-w-[320px] h-auto drop-shadow-[0_24px_30px_rgba(0,0,0,0.7)]"
            initial={{ y: 0 }}
            animate={reduceMotion ? { y: 0 } : { y: [0, -4, 0] }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
            }
            draggable={false}
          />
        </div>

        {/* Tier info — sits in a quiet base under the card photo */}
        <div className="relative px-6 pt-2 pb-6 border-t border-white/10 backdrop-blur-sm">
          <div className="flex justify-between items-start mb-5 mt-3">
            <div>
              <p className="eyebrow text-[hsl(var(--gold))]/80 mb-1.5">Tier</p>
              <h3 className="font-serif text-3xl text-white leading-none">
                Platinum
              </h3>
            </div>
            <div className="text-right">
              <p className="eyebrow text-[hsl(var(--gold))]/80 mb-1.5">
                Member Since
              </p>
              <p className="font-serif text-xl text-white">2019</p>
            </div>
          </div>

          <div className="mb-2 flex justify-between items-end text-[10px] font-bold uppercase tracking-wider">
            <span className="font-mono tabular-nums text-white">12,450 PTS</span>
            <span className="text-[hsl(var(--gold))]/80">2,550 TO DIAMOND</span>
          </div>
          <div className="h-1.5 w-full bg-white/10 overflow-hidden rounded-full">
            <div
              className="h-full bg-gradient-to-r from-[hsl(var(--gold))] to-[hsl(48_100%_70%)] w-[83%] rounded-full"
            />
          </div>
        </div>
      </div>

      {/* Stat slab grid */}
      <div className="grid grid-cols-2 gap-2 mb-8 mx-5">
        <div className="bg-[hsl(var(--navy))] text-white p-5">
          <p className="eyebrow opacity-60 mb-2">Comps</p>
          <p className="font-serif text-3xl">$142.50</p>
        </div>
        <div className="bg-[hsl(var(--blood))] text-white p-5">
          <p className="eyebrow opacity-70 mb-2">Hours · Mo</p>
          <p className="font-serif text-3xl">42.5</p>
        </div>
        <div className="bg-card border-l-4 border-[hsl(var(--gold))] p-5">
          <p className="eyebrow text-muted-foreground mb-2">Food Credit</p>
          <p className="font-serif text-3xl text-white">$60</p>
        </div>
        <div className="bg-card border-l-4 border-[hsl(var(--gold))] p-5">
          <p className="eyebrow text-muted-foreground mb-2">Tourney Entries</p>
          <p className="font-serif text-3xl text-white">2</p>
        </div>
      </div>

      {/* Offers */}
      <div className="mb-8 px-5">
        <div className="flex items-baseline gap-3 mb-3">
          <span className="font-mono text-xs text-[hsl(var(--gold))]">01</span>
          <div className="rule-gold h-[2px] w-6 mb-1" />
          <h3 className="font-serif text-2xl text-white">Available Offers</h3>
        </div>
        <div className="space-y-2">
          <div className="bg-card border-l-4 border-[hsl(var(--blood))] p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Gift className="w-5 h-5 text-[hsl(var(--gold))]" />
              <div>
                <p className="font-medium text-white">Free Appetizer</p>
                <p className="text-xs text-muted-foreground">Expires in 3 days</p>
              </div>
            </div>
            <button className="bg-[hsl(var(--gold))] text-black px-4 py-2 text-xs font-bold uppercase tracking-wider">Redeem</button>
          </div>
        </div>
      </div>

      {/* Activity */}
      <div className="px-5">
        <div className="flex items-baseline gap-3 mb-3">
          <span className="font-mono text-xs text-[hsl(var(--gold))]">02</span>
          <div className="rule-gold h-[2px] w-6 mb-1" />
          <h3 className="font-serif text-2xl text-white">Recent Activity</h3>
        </div>
        <div className="bg-card overflow-hidden">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`p-4 flex items-center justify-between ${i !== 3 ? 'border-b border-border/50' : ''}`}>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-white font-medium">Cash Game · 1/2 NLH</p>
                  <p className="text-xs text-muted-foreground">Oct 12 · 4.5 hours</p>
                </div>
              </div>
              <span className="font-mono text-sm text-[hsl(var(--gold))]">+450</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
