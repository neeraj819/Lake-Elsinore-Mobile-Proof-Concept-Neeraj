import { foodMenu } from "@/lib/mockData";
import { useAppState } from "@/lib/AppStateContext";
import { Plus, ShoppingBag, Coffee, BellRing, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useState } from "react";
import cjsHeroBg from "@/assets/cjs-hero-bg.png";
import cjsLogo from "@/assets/cjs-logo.png";

export default function Food() {
  const { cart, addToCart, clearCart } = useAppState();
  const [orderSent, setOrderSent] = useState(false);
  const reduceMotion = useReducedMotion();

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
      {/* HERO — atmospheric sports bar backdrop with reformatted CJ's logo as a framed plaque */}
      <div className="relative h-[320px] overflow-hidden">
        {/* AI-generated atmospheric backdrop */}
        <img
          src={cjsHeroBg}
          aria-hidden
          alt=""
          className="absolute inset-0 w-full h-full object-cover scale-110"
          style={{ objectPosition: "30% 50%" }}
        />
        {/* Soft vignette to settle the photo */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 55%, hsl(0 0% 0% / 0.35) 0%, hsl(0 0% 0% / 0.55) 100%)",
          }}
        />
        {/* Bottom fade-to-page so the hero blends seamlessly into the dark page */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-36"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, hsl(var(--background) / 0.85) 60%, hsl(var(--background)) 100%)",
          }}
        />
        {/* Top eyebrow */}
        <div className="absolute top-6 left-5 right-5 z-20 flex items-center gap-3">
          <div className="rule-gold h-[2px] w-8" />
          <p className="eyebrow text-[hsl(var(--gold))] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            Table Service
          </p>
        </div>

        {/* CJ's logo presented as a framed signage plaque hanging over the bar */}
        <div className="absolute inset-0 z-10 flex items-center justify-center px-6 pt-4">
          <motion.div
            className="relative rounded-xl overflow-hidden"
            initial={{ opacity: 1, y: 0 }}
            animate={reduceMotion ? { y: 0 } : { y: [0, -3, 0] }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 5, repeat: Infinity, ease: "easeInOut" }
            }
            style={{
              boxShadow:
                "0 18px 40px -8px rgba(0,0,0,0.85), 0 0 0 1px hsl(var(--gold) / 0.45), 0 0 32px hsl(var(--gold) / 0.18)",
            }}
          >
            <img
              src={cjsLogo}
              alt="CJ's Sports Grill & Turf Club"
              className="block w-full max-w-[280px] h-auto"
              draggable={false}
            />
            {/* Inner edge highlight to make the plaque feel premium */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none rounded-xl"
              style={{
                boxShadow: "inset 0 1px 0 hsl(0 0% 100% / 0.08), inset 0 -1px 0 hsl(0 0% 0% / 0.5)",
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Headline — sits flush under the hero */}
      <div className="px-5 -mt-4 pb-6 relative z-20">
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
