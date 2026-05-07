import { foodMenu, type FoodItem, type FoodTag } from "@/lib/mockData";
import { useAppState } from "@/lib/AppStateContext";
import {
  Plus,
  Minus,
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
  Trash2,
  MapPin,
  Package,
  Utensils,
  Check,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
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

type Fulfillment = "table" | "pickup";
type ConfirmedOrder = {
  fulfillment: Fulfillment;
  tableNumber: string;
  total: number;
  itemCount: number;
  ticket: string;
};

const TAX_RATE = 0.0875; // CA sales tax (approx)
const TABLE_OPTIONS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

export default function Food() {
  const { cart, addToCart, decrementFromCart, clearCart } = useAppState();
  const [query, setQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [fulfillment, setFulfillment] = useState<Fulfillment>("table");
  const [tableNumber, setTableNumber] = useState("4");
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);
  const reduceMotion = useReducedMotion();
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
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

  const handlePlaceOrder = () => {
    const ticket = `LE-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      fulfillment,
      tableNumber,
      total,
      itemCount: cartCount,
      ticket,
    });
    setCartOpen(false);
    clearCart();
  };

  // Close cart sheet on Escape
  const cartOpenRef = useRef(cartOpen);
  cartOpenRef.current = cartOpen;
  const confirmedRef = useRef(confirmedOrder);
  confirmedRef.current = confirmedOrder;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (confirmedRef.current) setConfirmedOrder(null);
      else if (cartOpenRef.current) setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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
              className="block w-full max-w-[230px] h-auto"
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
        <CallFloorButton />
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

      {/* Sticky cart bar — opens the review sheet */}
      <AnimatePresence>
        {cartCount > 0 && !cartOpen && !confirmedOrder && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-24 left-4 right-4 z-50 max-w-[358px] mx-auto md:left-auto md:right-auto md:w-[358px]"
          >
            <button
              onClick={() => setCartOpen(true)}
              className="w-full bg-[hsl(var(--gold))] text-black px-5 py-4 shadow-2xl flex items-center justify-between hover:bg-[hsl(var(--gold))]/95 transition-colors group rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-black text-[hsl(var(--gold))] flex items-center justify-center relative rounded">
                  <ShoppingBag className="w-5 h-5" />
                  <span className="absolute -top-1.5 -right-1.5 bg-[hsl(var(--blood))] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">Review Order</p>
                  <p className="font-serif text-lg leading-tight">${total.toFixed(2)}</p>
                </div>
              </div>
              <ArrowUpRight
                className="w-6 h-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2.5}
              />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart review sheet */}
      <AnimatePresence>
        {cartOpen && !confirmedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Review your order"
            className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center"
            onClick={(e) => {
              if (e.target === e.currentTarget) setCartOpen(false);
            }}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="
                bg-background w-full sm:max-w-[420px] sm:w-[420px]
                border-t-4 border-[hsl(var(--gold))] sm:border-t-0 sm:border-l-4
                rounded-t-2xl sm:rounded-none flex flex-col
                max-h-[88vh] sm:max-h-[92vh]
              "
            >
              {/* Sheet header */}
              <div className="flex items-start justify-between px-6 pt-6 pb-4 shrink-0">
                <div>
                  <p className="eyebrow text-[hsl(var(--gold))] mb-1.5">Your Order</p>
                  <h3 className="font-serif text-3xl text-white leading-none">
                    Review &amp; <em className="italic font-normal text-[hsl(var(--gold))]">send.</em>
                  </h3>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  aria-label="Close cart"
                  className="text-muted-foreground hover:text-white -mr-2 -mt-2 p-2 rounded-full hover:bg-white/5 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Scrollable body */}
              <div className="overflow-y-auto px-6 pb-6 hide-scrollbar">
                {/* Fulfillment toggle */}
                <p className="eyebrow text-muted-foreground mb-2">Fulfillment</p>
                <div className="grid grid-cols-2 gap-2 bg-card border border-border/60 p-1 rounded-xl mb-4 relative">
                  {(["table", "pickup"] as Fulfillment[]).map((f) => {
                    const active = fulfillment === f;
                    const Icon = f === "table" ? Utensils : Package;
                    return (
                      <button
                        key={f}
                        onClick={() => setFulfillment(f)}
                        aria-pressed={active}
                        className="relative py-3 rounded-lg text-xs font-bold uppercase tracking-[0.16em] transition-colors"
                      >
                        {active && (
                          <motion.span
                            layoutId="fulfillmentPill"
                            className="absolute inset-0 bg-[hsl(var(--gold))] rounded-lg"
                            transition={{ type: "spring", damping: 24, stiffness: 280 }}
                          />
                        )}
                        <span
                          className={`relative flex items-center justify-center gap-2 ${
                            active ? "text-black" : "text-muted-foreground"
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" strokeWidth={2.5} />
                          {f === "table" ? "Dine-In" : "Pickup"}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Conditional fulfillment detail */}
                {fulfillment === "table" ? (
                  <div className="bg-card border border-border/60 rounded-xl p-4 mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="w-3.5 h-3.5 text-[hsl(var(--gold))]" strokeWidth={2.5} />
                      <p className="eyebrow text-muted-foreground">Table number</p>
                    </div>
                    <div className="flex gap-1.5 overflow-x-auto hide-scrollbar -mx-1 px-1 pb-1">
                      {TABLE_OPTIONS.map((n) => {
                        const active = tableNumber === n;
                        return (
                          <button
                            key={n}
                            onClick={() => setTableNumber(n)}
                            aria-pressed={active}
                            aria-label={`Table ${n}`}
                            className={`shrink-0 w-10 h-10 rounded-lg font-mono text-sm tabular-nums transition-all active:scale-90 ${
                              active
                                ? "bg-[hsl(var(--gold))] text-black font-bold"
                                : "bg-white/[0.04] text-white/85 border border-white/15 hover:border-[hsl(var(--gold))]/50"
                            }`}
                          >
                            {n}
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground mt-3 font-bold">
                      Server brings it to <span className="text-[hsl(var(--gold))]">Table {tableNumber}</span>
                    </p>
                  </div>
                ) : (
                  <div className="bg-card border border-border/60 rounded-xl p-4 mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Package className="w-3.5 h-3.5 text-[hsl(var(--gold))]" strokeWidth={2.5} />
                      <p className="eyebrow text-muted-foreground">Pickup at the host desk</p>
                    </div>
                    <p className="text-sm text-white/85 leading-relaxed">
                      We'll text you when your order is ready. Estimated{" "}
                      <span className="font-mono text-[hsl(var(--gold))]">~12 min</span>.
                    </p>
                  </div>
                )}

                {/* Line items */}
                <p className="eyebrow text-muted-foreground mb-2">
                  Items{" "}
                  <span className="font-mono tabular-nums text-[hsl(var(--gold))]">
                    {cartCount}
                  </span>
                </p>
                {cart.length === 0 ? (
                  <div className="bg-card border border-dashed border-border/60 rounded-xl p-8 text-center">
                    <p className="text-sm text-muted-foreground">Your cart is empty.</p>
                  </div>
                ) : (
                  <ul className="space-y-2 mb-6">
                    {cart.map((item) => (
                      <li
                        key={item.id}
                        className="bg-card border-l-4 border-[hsl(var(--gold))] rounded-r-lg p-3 flex items-center gap-3"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-serif text-base text-white leading-tight truncate">
                            {item.name}
                          </p>
                          <p className="font-mono text-xs text-muted-foreground tabular-nums mt-0.5">
                            ${item.price.toFixed(2)} ea
                          </p>
                        </div>
                        {/* Qty stepper */}
                        <div className="flex items-center bg-black/40 border border-white/10 rounded-lg overflow-hidden">
                          <button
                            onClick={() => decrementFromCart(item.id)}
                            aria-label={`Decrease ${item.name}`}
                            className="w-8 h-8 flex items-center justify-center text-white/85 hover:bg-white/10 active:scale-90 transition-all"
                          >
                            {item.quantity === 1 ? (
                              <Trash2 className="w-3.5 h-3.5" strokeWidth={2.25} />
                            ) : (
                              <Minus className="w-3.5 h-3.5" strokeWidth={2.5} />
                            )}
                          </button>
                          <span className="w-8 text-center font-mono text-sm tabular-nums text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              addToCart({ id: item.id, name: item.name, price: item.price, kind: "food" })
                            }
                            aria-label={`Add another ${item.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[hsl(var(--gold))] hover:bg-[hsl(var(--gold))]/10 active:scale-90 transition-all"
                          >
                            <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                          </button>
                        </div>
                        <span className="font-mono text-sm text-[hsl(var(--gold))] tabular-nums w-14 text-right shrink-0">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Totals */}
                {cart.length > 0 && (
                  <div className="bg-card/60 border border-border/40 rounded-xl p-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-mono tabular-nums text-white">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Tax <span className="text-[10px] tracking-wider">(8.75%)</span>
                      </span>
                      <span className="font-mono tabular-nums text-white">${tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-border/50 pt-3 mt-1 flex justify-between items-baseline">
                      <span className="eyebrow text-[hsl(var(--gold))]">Total</span>
                      <span className="font-serif text-2xl tabular-nums text-white">
                        ${total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Sticky CTA */}
              <div className="px-6 pt-3 pb-6 border-t border-border/40 bg-background shrink-0 pb-safe">
                <button
                  onClick={handlePlaceOrder}
                  disabled={cart.length === 0}
                  className="
                    w-full bg-[hsl(var(--blood))] text-white py-4 px-5 rounded-lg
                    font-bold uppercase tracking-[0.16em] text-xs
                    flex items-center justify-between
                    hover:bg-[hsl(var(--blood))]/90 active:scale-[0.99] transition-all
                    disabled:opacity-40 disabled:cursor-not-allowed group
                  "
                >
                  <span>
                    Place Order ·{" "}
                    <span className="font-mono tabular-nums">${total.toFixed(2)}</span>
                  </span>
                  <ArrowUpRight
                    className="w-5 h-5 text-[hsl(var(--gold))] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2.5}
                  />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Order confirmation modal */}
      <AnimatePresence>
        {confirmedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Order confirmed"
            className="fixed inset-0 z-[70] flex items-center justify-center p-6 bg-black/85 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) setConfirmedOrder(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 22, stiffness: 240 }}
              className="bg-[hsl(var(--gold))] text-black w-full max-w-sm rounded-2xl overflow-hidden"
            >
              <div className="p-7">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 bg-black text-[hsl(var(--gold))] rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4" strokeWidth={3} />
                  </div>
                  <p className="eyebrow opacity-80">Confirmed</p>
                </div>
                <h3 className="font-serif text-3xl mb-2 leading-tight">
                  Order{" "}
                  <em className="italic font-normal">
                    {confirmedOrder.fulfillment === "table" ? "on its way." : "in the kitchen."}
                  </em>
                </h3>
                <p className="text-sm opacity-80 mb-5 leading-relaxed">
                  {confirmedOrder.fulfillment === "table"
                    ? `Your server will bring everything to Table ${confirmedOrder.tableNumber}.`
                    : "We'll text you when it's ready. Pick up at the host desk."}
                </p>

                <div className="bg-black/10 rounded-lg p-4 grid grid-cols-3 gap-3 mb-5">
                  <div>
                    <p className="text-[9px] uppercase tracking-wider font-bold opacity-60">Ticket</p>
                    <p className="font-mono text-base tabular-nums mt-0.5">{confirmedOrder.ticket}</p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-wider font-bold opacity-60">
                      {confirmedOrder.fulfillment === "table" ? "Table" : "ETA"}
                    </p>
                    <p className="font-mono text-base tabular-nums mt-0.5">
                      {confirmedOrder.fulfillment === "table"
                        ? confirmedOrder.tableNumber
                        : "~12m"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-wider font-bold opacity-60">Total</p>
                    <p className="font-mono text-base tabular-nums mt-0.5">
                      ${confirmedOrder.total.toFixed(2)}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setConfirmedOrder(null)}
                  className="w-full bg-black text-white py-3.5 rounded-lg font-bold uppercase tracking-[0.16em] text-xs hover:bg-black/85 transition-colors"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   CALL FLOOR — quick-action button + bottom-sheet form
   Shows the player's name, accepts table # + seat #, then
   confirms the request was sent. Persists the seat in app state
   so subsequent opens pre-fill.
   ============================================================ */
function CallFloorButton() {
  const { playerName, seat, setSeat } = useAppState();
  const [open, setOpen] = useState(false);
  const [table, setTable] = useState(seat?.table ?? "");
  const [seatNum, setSeatNum] = useState(seat?.seat ?? "");
  const [sent, setSent] = useState(false);

  // Sync inputs from saved seat each time the sheet opens.
  useEffect(() => {
    if (open) {
      setTable(seat?.table ?? "");
      setSeatNum(seat?.seat ?? "");
      setSent(false);
    }
  }, [open, seat]);

  const canSend = table.trim() !== "" && seatNum.trim() !== "";

  const handleSend = () => {
    if (!canSend) return;
    setSeat({ table: table.trim(), seat: seatNum.trim() });
    setSent(true);
    window.setTimeout(() => setOpen(false), 2000);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="tile-blood p-5 flex flex-col items-start gap-2 active:scale-[0.97] transition-transform relative"
      >
        <BellRing className="w-6 h-6" strokeWidth={2.5} />
        <span className="font-serif text-xl">Call Floor</span>
        {seat && (
          <span className="absolute top-2 right-2 font-mono text-[10px] tabular-nums bg-black/45 text-white px-1.5 py-0.5 rounded tracking-wider">
            T{seat.table} · S{seat.seat}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <CallFloorSheet
            playerName={playerName}
            table={table}
            seatNum={seatNum}
            setTable={setTable}
            setSeatNum={setSeatNum}
            sent={sent}
            canSend={canSend}
            onClose={() => setOpen(false)}
            onSend={handleSend}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function CallFloorSheet({
  playerName,
  table,
  seatNum,
  setTable,
  setSeatNum,
  sent,
  canSend,
  onClose,
  onSend,
}: {
  playerName: string;
  table: string;
  seatNum: string;
  setTable: (v: string) => void;
  setSeatNum: (v: string) => void;
  sent: boolean;
  canSend: boolean;
  onClose: () => void;
  onSend: () => void;
}) {
  const initials = playerName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <motion.div
      className="absolute inset-0 z-[60] flex items-end justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.button
        type="button"
        aria-label="Close"
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Sheet */}
      <motion.div
        className="relative w-full max-w-md bg-[hsl(var(--ink))] border-t border-[hsl(var(--gold))]/30 rounded-t-2xl overflow-hidden shadow-[0_-12px_40px_rgba(0,0,0,0.6)]"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 280 }}
        role="dialog"
        aria-modal="true"
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-white/15" />
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {!sent ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="p-5 pb-7"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5 gap-3">
                <div className="min-w-0">
                  <p className="eyebrow text-[hsl(var(--gold))] flex items-center gap-1.5 mb-1.5">
                    <BellRing className="w-3 h-3" strokeWidth={2.75} />
                    Floor Request
                  </p>
                  <h3 className="font-serif text-3xl text-white leading-[0.95]">
                    Call the<br />
                    <em className="italic font-normal text-[hsl(var(--gold))]">Floor.</em>
                  </h3>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="w-8 h-8 flex items-center justify-center text-white/55 hover:text-white hover:bg-white/10 rounded-full transition-colors shrink-0"
                >
                  <X className="w-5 h-5" strokeWidth={2.5} />
                </button>
              </div>

              {/* Player identity */}
              <div className="bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 mb-3 flex items-center gap-3">
                <div className="bg-[hsl(var(--gold))] text-black w-10 h-10 flex items-center justify-center rounded-full font-serif text-base shrink-0">
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="eyebrow text-muted-foreground mb-0.5">Player</p>
                  <p className="font-serif text-lg text-white leading-tight truncate">
                    {playerName}
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[hsl(var(--gold))] shrink-0">
                  Verified
                </span>
              </div>

              {/* Table + seat inputs */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                <SeatInput
                  label="Table"
                  value={table}
                  onChange={setTable}
                  placeholder="12"
                  icon={<MapPin className="w-3 h-3" strokeWidth={2.5} />}
                />
                <SeatInput
                  label="Seat"
                  value={seatNum}
                  onChange={setSeatNum}
                  placeholder="4"
                  icon={<Utensils className="w-3 h-3" strokeWidth={2.5} />}
                />
              </div>

              {/* CTA */}
              <button
                onClick={onSend}
                disabled={!canSend}
                className="w-full bg-[hsl(var(--blood))] text-white py-4 px-5 font-bold uppercase tracking-[0.16em] text-xs flex items-center justify-between hover:bg-[hsl(var(--blood))]/90 active:scale-[0.99] transition-all disabled:opacity-45 disabled:cursor-not-allowed group"
              >
                <span className="flex items-center gap-2">
                  <BellRing className="w-4 h-4" strokeWidth={2.75} />
                  Notify Floor
                </span>
                <ArrowUpRight
                  className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2.5}
                />
              </button>

              <p className="text-[10px] uppercase tracking-[0.18em] text-white/40 mt-3 text-center font-bold">
                <Clock className="inline w-3 h-3 mr-1 -mt-0.5" strokeWidth={2.5} />
                Avg response · 2 min
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="sent"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="p-7 pb-9 text-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", damping: 14, stiffness: 280 }}
                className="bg-[hsl(var(--gold))] text-black w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_24px_-4px_hsl(var(--gold)/0.7)]"
              >
                <Check className="w-7 h-7" strokeWidth={3.25} />
              </motion.div>
              <p className="eyebrow text-[hsl(var(--gold))] mb-2">Floor Notified</p>
              <h3 className="font-serif text-2xl text-white leading-tight mb-3">
                On the way to{" "}
                <em className="italic font-normal text-[hsl(var(--gold))]">
                  Table {table} · Seat {seatNum}.
                </em>
              </h3>
              <p className="text-sm text-white/60">
                Thanks, {playerName.split(" ")[0]}. Hang tight.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

function SeatInput({
  label,
  value,
  onChange,
  placeholder,
  icon,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  icon: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="eyebrow text-muted-foreground mb-1.5 flex items-center gap-1.5">
        <span className="text-[hsl(var(--gold))]">{icon}</span>
        {label}
      </span>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/[^0-9]/g, "").slice(0, 3))}
        placeholder={placeholder}
        aria-label={label}
        className="w-full bg-white/[0.04] border border-white/15 rounded-lg px-4 py-3 font-mono text-2xl tabular-nums text-white text-center focus:outline-none focus:border-[hsl(var(--gold))]/60 focus:ring-1 focus:ring-[hsl(var(--gold))]/30 transition-colors"
      />
    </label>
  );
}
