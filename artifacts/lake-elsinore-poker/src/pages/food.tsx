import { foodMenu } from "@/lib/mockData";
import { useAppState } from "@/lib/AppStateContext";
import { Plus, ShoppingBag, Coffee, BellRing, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Food() {
  const { cart, addToCart, clearCart } = useAppState();
  const [orderSent, setOrderSent] = useState(false);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const categories = Array.from(new Set(foodMenu.map(item => item.category)));

  const handleSendOrder = () => {
    setOrderSent(true);
    clearCart();
    setTimeout(() => setOrderSent(false), 3000);
  };

  return (
    <div className="flex flex-col min-h-full pb-32">
      <div className="px-5 pt-6 pb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="rule-gold h-[2px] w-8" />
          <p className="eyebrow text-[hsl(var(--gold))]">Table Service</p>
        </div>
        <h2 className="font-serif text-5xl text-white leading-[0.95] tracking-tight">
          Order to<br /><em className="italic font-normal text-[hsl(var(--gold))]">Your Seat.</em>
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-2 px-5 mb-8">
        <button className="tile-gold p-5 flex flex-col items-start gap-2 active:scale-[0.97] transition-transform">
          <Coffee className="w-6 h-6" strokeWidth={2.5} />
          <span className="font-serif text-xl">Drink Refill</span>
        </button>
        <button className="tile-blood p-5 flex flex-col items-start gap-2 active:scale-[0.97] transition-transform">
          <BellRing className="w-6 h-6" strokeWidth={2.5} />
          <span className="font-serif text-xl">Call Floor</span>
        </button>
      </div>

      <div className="px-5 space-y-8">
        {categories.map((category, ci) => (
          <div key={category}>
            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-mono text-xs text-[hsl(var(--gold))]">{String(ci + 1).padStart(2, "0")}</span>
              <div className="rule-gold h-[2px] w-6 mb-1" />
              <h3 className="font-serif text-2xl text-white">{category}</h3>
            </div>
            <div className="space-y-2">
              {foodMenu.filter(item => item.category === category).map(item => (
                <div key={item.id} className="bg-card border-l-4 border-[hsl(var(--gold))] p-4 flex justify-between items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-lg text-white mb-1 leading-tight">{item.name}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{item.description}</p>
                    <p className="text-sm font-mono text-[hsl(var(--gold))]">${item.price}</p>
                  </div>
                  <button
                    onClick={() => addToCart({ ...item, kind: "food" })}
                    className="w-10 h-10 bg-[hsl(var(--gold))] text-black flex items-center justify-center hover:bg-[hsl(var(--gold))]/90 active:scale-95 transition-all shrink-0"
                    aria-label={`Add ${item.name}`}
                  >
                    <Plus className="w-5 h-5" strokeWidth={2.5} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Cart bar */}
      <AnimatePresence>
        {cartCount > 0 && !orderSent && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-24 left-4 right-4 z-50 max-w-[358px] mx-auto md:left-auto md:right-auto md:w-[358px]"
          >
            <button
              onClick={handleSendOrder}
              className="w-full bg-[hsl(var(--gold))] text-black px-5 py-4 shadow-2xl flex items-center justify-between hover:bg-[hsl(var(--gold))]/95 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-black text-[hsl(var(--gold))] flex items-center justify-center relative">
                  <ShoppingBag className="w-5 h-5" />
                  <span className="absolute -top-1.5 -right-1.5 bg-[hsl(var(--blood))] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">Send to Table 4</p>
                  <p className="font-serif text-lg leading-tight">${cartTotal.toFixed(2)}</p>
                </div>
              </div>
              <ArrowUpRight className="w-6 h-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.5} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {orderSent && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/85 backdrop-blur-sm"
          >
            <div className="bg-[hsl(var(--gold))] text-black p-7 max-w-sm w-full">
              <p className="eyebrow opacity-70 mb-2">Confirmed</p>
              <h3 className="font-serif text-3xl mb-2 leading-tight">Order Sent.</h3>
              <p className="text-sm opacity-80 mb-6">Items will be brought to your table.</p>
              <button onClick={() => setOrderSent(false)} className="bg-black text-white px-5 py-3 font-bold uppercase tracking-wider text-xs">
                Dismiss
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
