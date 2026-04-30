import { promotionsData } from "@/lib/mockData";
import { Sparkles, Clock, CheckCircle2 } from "lucide-react";

export default function Promotions() {
  return (
    <div className="p-4 flex flex-col min-h-full">
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-white mb-2">Promotions</h2>
        <p className="text-sm text-muted-foreground">Current room offers and bonuses.</p>
      </div>

      <div className="space-y-4 pb-8">
        {promotionsData.map((promo, i) => (
          <div key={promo.id} className="relative bg-card border border-border rounded-2xl overflow-hidden group">
            {/* Decorative background element for the first promo to make it pop */}
            {i === 0 && (
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
            )}
            
            <div className="relative p-6">
              <div className="flex items-center gap-2 text-primary mb-3">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">{promo.time}</span>
              </div>
              
              <h3 className="text-xl font-serif text-white mb-2">{promo.title}</h3>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                {promo.description}
              </p>
              
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{promo.eligibility}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
