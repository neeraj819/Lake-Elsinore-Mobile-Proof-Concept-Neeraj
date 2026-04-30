import { Award, ChevronRight, Gift, Clock, History } from "lucide-react";

export default function Rewards() {
  return (
    <div className="p-4 flex flex-col min-h-full pb-20">
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-white mb-2">Rewards</h2>
        <p className="text-sm text-muted-foreground">Your player card and tier status.</p>
      </div>

      {/* Tier Card */}
      <div className="relative rounded-2xl overflow-hidden mb-6 p-6 border border-border shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-black z-0" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20 z-0 pointer-events-none" />
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Tier Level</p>
              <h3 className="text-3xl font-serif text-white tracking-wide">Platinum</h3>
            </div>
            <Award className="w-8 h-8 text-primary" />
          </div>
          
          <div className="mb-2 flex justify-between text-sm">
            <span className="text-white">12,450 pts</span>
            <span className="text-muted-foreground">15,000 for Diamond</span>
          </div>
          <div className="h-2 w-full bg-black rounded-full overflow-hidden mb-4">
            <div className="h-full bg-primary w-[83%] rounded-full" />
          </div>
          
          <p className="text-xs text-muted-foreground">Member since 2019</p>
        </div>
      </div>

      {/* Balances */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground mb-1">Comps Balance</p>
          <p className="text-xl font-medium text-white">$142.50</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground mb-1">Hours Played (Mo)</p>
          <p className="text-xl font-medium text-white">42.5</p>
        </div>
      </div>

      {/* Offers */}
      <div className="mb-8">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">Available Offers</h3>
        <div className="space-y-3">
          <div className="bg-secondary border border-border rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium text-white">Free Appetizer</p>
                <p className="text-xs text-muted-foreground">Expires in 3 days</p>
              </div>
            </div>
            <button className="text-sm text-primary font-medium hover:underline">Redeem</button>
          </div>
        </div>
      </div>

      {/* History */}
      <div>
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">Recent Activity</h3>
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`p-4 flex items-center justify-between ${i !== 3 ? 'border-b border-border/50' : ''}`}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center text-muted-foreground">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm text-white">Cash Game Play - 1/2 NLH</p>
                  <p className="text-xs text-muted-foreground">Oct 12 • 4.5 hours</p>
                </div>
              </div>
              <span className="text-sm font-medium text-primary">+450 pts</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
