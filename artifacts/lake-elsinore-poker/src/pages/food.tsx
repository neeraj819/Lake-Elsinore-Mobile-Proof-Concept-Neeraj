import { foodMenu, type FoodItem, type FoodTag } from "@/lib/mockData";
import { useAppState } from "@/lib/AppStateContext";
import {
  Plus,
  ShoppingBag,
  Coffee,
  BellRing,
  ArrowUpRight,
  Search,
  X,
  Flame,
  Leaf,
  Sparkles,
  Star,
  Wheat,
  Clock,
  SearchX,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import cjsHeroBg from "@/assets/cjs-hero-bg.png";
import cjsLogo from "@/assets/cjs-logo.png";

// All tag pills use only brand tokens (gold / blood / bone) — no off-palette colors.
// Promotional tags (popular, spicy, new) are saturated; dietary marks (veg, gf) are monochrome hairline pills.
const TAG_META: Record<FoodTag, { label: string; icon: typeof Flame; classes: string }> = {
  popular: {
    label: "Popular",
    icon: Star,
    classes: "bg-[hsl(var(--gold))]/15 text-[hsl(var(--gold))] border border-[hsl(var(--gold))]/30",
  },
  spicy: {
    label: "Spicy",
    icon: Flame,
    classes: "bg-[hsl(var(--blood))]/15 text-[hsl(var(--blood))] border border-[hsl(var(--blood))]/35",
  },
  new: {
    label: "New",
    icon: Sparkles,
    classes: "bg-transparent text-[hsl(var(--gold))] border border-[hsl(var(--gold))]/55",
  },
  veg: {
    label: "Veg",
    icon: Leaf,
    classes: "bg-white/[0.04] text-white/85 border border-white/20",
  },
  gf: {
    label: "GF",
    icon: Wheat,
    classes: "bg-white/[0.04] text-white/85 border border-white/20",
  },
};

function TagPill({ tag }: { tag: FoodTag }) {
  const meta = TAG_META[tag];
  const Icon = meta.icon;
  return (
    <span
      className={`inline-flex items-center gap-1 ${meta.classes} text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded`}
    >
      <Icon className="w-3 h-3" strokeWidth={2.5} />
      {meta.label}
    </span>
  );
}

export default function Food() {
  const { cart, addToCart, clearCart } = useAppState();
  const [orderSent, setOrderSent] = useState(false);
  const [query, setQuery] = useState("");
  const reduceMotion = useReducedMotion();
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const categories = useMemo(
    () => Array.from(new Set(foodMenu.map((item) => item.category))),
    []
  );

  const normalized = query.trim().toLowerCase();
  const filteredMenu = useMemo<FoodItem[]>(() => {
    if (!normalized) return foodMenu;
    return foodMenu.filter(
      (item) =>
        item.name.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized) ||
        (item.tags ?? []).some((t) => TAG_META[t].label.toLowerCase().includes(normalized))
    );
  }, [normalized]);

  const visibleCategories = useMemo(
    () => categories.filter((c) => filteredMenu.some((i) => i.category === c)),
    [categories, filteredMenu]
  );

  const countByCategory = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of categories) map[c] = foodMenu.filter((i) => i.category === c).length;
    return map;
  }, [categories]);

  const scrollToCategory = (cat: string) => {
    const el = sectionRefs.current[cat];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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

      {/* Quick action tiles */}
      <div className="grid grid-cols-2 gap-2 px-5 mb-6">
        <button className="tile-gold p-5 flex flex-col items-start gap-2 active:scale-[0.97] transition-transform">
          <Coffee className="w-6 h-6" strokeWidth={2.5} />
          <span className="font-serif text-xl">Drink Refill</span>
        </button>
        <button className="tile-blood p-5 flex flex-col items-start gap-2 active:scale-[0.97] transition-transform">
          <BellRing className="w-6 h-6" strokeWidth={2.5} />
          <span className="font-serif text-xl">Call Floor</span>
        </button>
      </div>

      {/* Search input */}
      <div className="px-5 mb-3">
        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none"
            strokeWidth={2.25}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search menu, tags, or category…"
            aria-label="Search menu"
            className="
              w-full bg-card border border-border/60 rounded-xl
              pl-11 pr-10 py-3 text-sm text-white placeholder:text-muted-foreground
              focus:outline-none focus:border-[hsl(var(--gold))]/60 focus:ring-1 focus:ring-[hsl(var(--gold))]/30
              transition-colors
            "
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full text-muted-foreground hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" strokeWidth={2.5} />
            </button>
          )}
        </div>
        {query && (
          <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-bold">
            <span className="font-mono tabular-nums text-[hsl(var(--gold))]">{filteredMenu.length}</span>{" "}
            {filteredMenu.length === 1 ? "result" : "results"} for "<span className="text-white normal-case font-normal tracking-normal">{query}</span>"
          </p>
        )}
      </div>

      {/* Category chip nav — horizontal scroll, tap to scroll-to-section */}
      {!query && (
        <div className="-mx-5 mb-6 overflow-x-auto hide-scrollbar">
          <div className="flex gap-2 px-5 pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => scrollToCategory(cat)}
                className="
                  shrink-0 inline-flex items-center gap-2 bg-card border border-border/60
                  px-3.5 py-2 rounded-full
                  text-xs font-bold uppercase tracking-wider text-white/85
                  hover:border-[hsl(var(--gold))]/60 hover:text-[hsl(var(--gold))]
                  active:scale-95 transition-all
                "
              >
                {cat}
                <span className="font-mono tabular-nums text-[10px] text-muted-foreground">
                  {countByCategory[cat]}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Menu sections (or empty state) */}
      {visibleCategories.length === 0 ? (
        <div className="mx-5 mb-8 bg-card border border-border/60 rounded-2xl p-8 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4">
            <SearchX className="w-5 h-5 text-muted-foreground" strokeWidth={2} />
          </div>
          <p className="font-serif text-2xl text-white leading-tight mb-1">
            No matches.
          </p>
          <p className="text-sm text-muted-foreground mb-5 max-w-[220px]">
            Try a different keyword, or browse the full menu.
          </p>
          <button
            onClick={() => setQuery("")}
            className="bg-[hsl(var(--gold))] text-black px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full active:scale-95 transition-transform"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="px-5 space-y-8">
          {visibleCategories.map((category, ci) => {
            const items = filteredMenu.filter((item) => item.category === category);
            return (
              <div
                key={category}
                ref={(el) => {
                  sectionRefs.current[category] = el;
                }}
                className="scroll-mt-4"
              >
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="font-mono text-xs text-[hsl(var(--gold))]">
                    {String(ci + 1).padStart(2, "0")}
                  </span>
                  <div className="rule-gold h-[2px] w-6 mb-1" />
                  <h3 className="font-serif text-2xl text-white">{category}</h3>
                  <span className="font-mono text-xs text-muted-foreground ml-auto">
                    {items.length} {items.length === 1 ? "item" : "items"}
                  </span>
                </div>
                <div className="space-y-2">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="bg-card border-l-4 border-[hsl(var(--gold))] p-4 flex justify-between items-start gap-4 hover:bg-card/80 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4 className="font-serif text-lg text-white leading-tight">
                            {item.name}
                          </h4>
                          <span className="font-mono text-sm text-[hsl(var(--gold))] tabular-nums shrink-0">
                            ${item.price}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                          {item.description}
                        </p>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {item.tags?.map((t) => <TagPill key={t} tag={t} />)}
                          {item.prepTime && (
                            <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground font-mono ml-auto">
                              <Clock className="w-2.5 h-2.5" strokeWidth={2.5} />
                              {item.prepTime}
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, kind: "food" })}
                        className="w-10 h-10 bg-[hsl(var(--gold))] text-black flex items-center justify-center rounded-lg hover:bg-[hsl(var(--gold))]/90 active:scale-90 transition-all shrink-0"
                        aria-label={`Add ${item.name} to order`}
                      >
                        <Plus className="w-5 h-5" strokeWidth={2.5} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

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
