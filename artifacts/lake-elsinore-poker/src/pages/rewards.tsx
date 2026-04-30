import { Award, Gift, Clock } from "lucide-react";

export default function Rewards() {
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

      {/* Bold tier slab */}
      <div className="mx-5 mb-6 relative bg-[hsl(var(--gold))] text-black overflow-hidden">
        <div className="absolute -bottom-10 -right-10 opacity-10">
          <Award className="w-48 h-48" strokeWidth={1.5} />
        </div>
        <div className="relative p-6">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="eyebrow opacity-70 mb-2">Tier</p>
              <h3 className="font-serif text-5xl leading-none">Platinum</h3>
            </div>
            <div className="text-right">
              <p className="eyebrow opacity-70 mb-2">Member Since</p>
              <p className="font-serif text-2xl">2019</p>
            </div>
          </div>

          <div className="mb-2 flex justify-between items-end text-xs font-bold uppercase tracking-wider">
            <span>12,450 PTS</span>
            <span className="opacity-70">2,550 TO DIAMOND</span>
          </div>
          <div className="h-1.5 w-full bg-black/15 overflow-hidden">
            <div className="h-full bg-black w-[83%]" />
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
