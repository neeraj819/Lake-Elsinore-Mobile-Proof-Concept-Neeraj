import { useEffect, useRef, useState } from "react";
import { useAppState } from "@/lib/AppStateContext";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ShoppingBag, Check, Minus, X } from "lucide-react";

import product0 from "@/assets/shop/product-0.png";
import product1 from "@/assets/shop/product-1.png";
import product2 from "@/assets/shop/product-2.png";
import product3 from "@/assets/shop/product-3.png";

type Category = "All" | "Hoodies" | "Jackets" | "Tees" | "Action";

type Product = {
  id: string;
  name: string;
  italicWord?: string;
  category: Exclude<Category, "All">;
  retail: number;
  member: number;
  image: string;
  cardTone: "bone" | "ink" | "navy" | "blood";
  badge?: string;
  qualifier: string;
};

const PRODUCTS: Product[] = [
  {
    id: "cjs-zip-hoodie-black",
    name: "CJ's Zip-Up",
    italicWord: "Hoodie.",
    category: "Hoodies",
    retail: 45,
    member: 40,
    image: product0,
    cardTone: "bone",
    badge: "Bestseller",
    qualifier: "Embroidered chest crest · Heavyweight cotton blend · Unisex sizing.",
  },
  {
    id: "le-casino-jacket",
    name: "Lake Elsinore",
    italicWord: "Jacket.",
    category: "Jackets",
    retail: 69,
    member: 62,
    image: product1,
    cardTone: "ink",
    badge: "Limited",
    qualifier: "Black shell with gold lettering · Stand collar · Storm-flap zip.",
  },
  {
    id: "le-casino-tee-black",
    name: "Casino Tee.",
    italicWord: undefined,
    category: "Tees",
    retail: 20,
    member: 18,
    image: product2,
    cardTone: "blood",
    qualifier: "Front + back graphic · Ringspun cotton · True to size.",
  },
  {
    id: "cjs-dodger-action-tee",
    name: "Catch the",
    italicWord: "Dodger.",
    category: "Action",
    retail: 20,
    member: 18,
    image: product3,
    cardTone: "navy",
    badge: "Action Game",
    qualifier: "CJ's action-game collectible tee · Limited print run.",
  },
];

const CATEGORIES: Category[] = ["All", "Hoodies", "Jackets", "Tees", "Action"];

export default function Shop() {
  const { cart, addToCart, decrementFromCart } = useAppState();
  const [active, setActive] = useState<Category>("All");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [recentlyAdded, setRecentlyAdded] = useState<string | null>(null);

  const visible = active === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);
  // Only show merch items in the shop drawer (food cart lives in /food)
  const merchItems = cart.filter((i) => i.kind === "merch");
  const itemCount = merchItems.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = merchItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleAdd = (p: Product) => {
    addToCart({
      id: p.id,
      name: p.name + (p.italicWord ? " " + p.italicWord : ""),
      price: p.member,
      kind: "merch",
    });
    setRecentlyAdded(p.id);
    setTimeout(() => setRecentlyAdded((curr) => (curr === p.id ? null : curr)), 1400);
  };

  return (
    <div className="flex flex-col min-h-full bg-background pb-12">
      {/* Cover */}
      <header className="relative bg-[hsl(var(--ink))] text-white px-6 pt-14 pb-10 overflow-hidden">
        {/* faint diagonal pinstripes */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, hsl(var(--gold)) 0 1px, transparent 1px 14px)",
          }}
        />

        <motion.div
          className="flex items-center justify-between mb-6 relative"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[hsl(var(--gold))] tabular-nums">01</span>
            <div className="rule-gold h-[2px] w-6 mb-1" />
            <p className="eyebrow text-white/85">Merch · Lake Elsinore</p>
          </div>

          <button
            onClick={() => setDrawerOpen(true)}
            aria-label={`Cart ${itemCount} items`}
            className="relative inline-flex items-center justify-center bg-[hsl(var(--gold))] text-black w-10 h-10 hover:scale-[1.04] transition-transform"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={2.25} />
            <AnimatePresence>
              {itemCount > 0 && (
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
                  className="absolute -top-1.5 -right-1.5 bg-[hsl(var(--blood))] text-white text-[10px] font-bold tabular-nums w-5 h-5 flex items-center justify-center rounded-full"
                >
                  {itemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </motion.div>

        <motion.h1
          className="font-serif text-[4.5rem] leading-[0.82] tracking-tight text-white relative"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          The{" "}
          <em className="italic font-normal text-[hsl(var(--gold))]">Shop.</em>
        </motion.h1>

        <motion.p
          className="font-serif text-base italic text-white/70 mt-3 max-w-[28ch] relative"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          Outfit your run. Pickup at the host desk during your session — no shipping required.
        </motion.p>

        {/* meta line */}
        <motion.div
          className="flex items-center gap-4 mt-6 pt-4 border-t border-white/10 relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55 }}
        >
          <div>
            <p className="eyebrow text-white/45 mb-1">Items</p>
            <p className="font-mono text-sm tabular-nums text-white">{PRODUCTS.length}</p>
          </div>
          <div className="w-px h-7 bg-white/10" />
          <div>
            <p className="eyebrow text-white/45 mb-1">Member discount</p>
            <p className="font-mono text-sm tabular-nums text-[hsl(var(--gold))]">−10%</p>
          </div>
          <div className="w-px h-7 bg-white/10" />
          <div>
            <p className="eyebrow text-white/45 mb-1">Pickup</p>
            <p className="font-mono text-sm text-white">Host Desk</p>
          </div>
        </motion.div>
      </header>

      {/* Category filter */}
      <div className="sticky top-0 z-20 bg-background border-b border-border">
        <div className="flex gap-2 px-5 py-3 overflow-x-auto hide-scrollbar">
          {CATEGORIES.map((cat, i) => {
            const isActive = active === cat;
            return (
              <motion.button
                key={cat}
                onClick={() => setActive(cat)}
                aria-pressed={isActive}
                className={`shrink-0 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors ${
                  isActive
                    ? "bg-[hsl(var(--gold))] text-black"
                    : "bg-card text-muted-foreground hover:text-white"
                }`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.04 * i + 0.45 }}
              >
                {cat}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Product grid */}
      <section className="px-5 pt-6">
        <div className="grid grid-cols-2 gap-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                index={i}
                total={PRODUCTS.length}
                added={recentlyAdded === p.id}
                onAdd={() => handleAdd(p)}
              />
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Editorial split — pickup info */}
      <section className="mt-12 mx-5 bg-[hsl(var(--navy))] text-white">
        <div className="p-6">
          <div className="flex items-baseline gap-3 mb-3">
            <span className="font-mono text-xs text-[hsl(var(--gold))] tabular-nums">02</span>
            <div className="rule-gold h-[2px] w-6 mb-1" />
            <p className="eyebrow text-white/80">How pickup works</p>
          </div>
          <h4 className="font-serif text-3xl leading-[0.95] mb-4">
            Order now,<br />
            <em className="italic font-normal text-[hsl(var(--gold))]">grab tonight.</em>
          </h4>
          <ol className="space-y-3 text-sm text-white/80">
            <PickupStep n="1" text="Add merch to your cart from this screen." />
            <PickupStep n="2" text="Pay at the host desk when you check in for your seat." />
            <PickupStep n="3" text="Items handed over with your buy-in receipt. Sizing exchanges any time." />
          </ol>
        </div>
      </section>

      {/* Footer disclaimer */}
      <p className="px-6 mt-8 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        Member pricing applies to active CJ's Card Room loyalty members. Inventory subject to availability. Prototype pricing — display only.
      </p>

      {/* Cart drawer */}
      <CartDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={merchItems}
        subtotal={subtotal}
        onDecrement={decrementFromCart}
      />
    </div>
  );
}

/* ---------------- Product card ---------------- */

function ProductCard({
  product,
  index,
  total,
  added,
  onAdd,
}: {
  product: Product;
  index: number;
  total: number;
  added: boolean;
  onAdd: () => void;
}) {
  const toneBg: Record<Product["cardTone"], string> = {
    bone: "bg-[hsl(var(--bone))]",
    ink: "bg-[hsl(var(--ink))]",
    navy: "bg-[hsl(var(--navy))]",
    blood: "bg-[hsl(var(--blood))]",
  };
  const isLight = product.cardTone === "bone";
  const textColor = isLight ? "text-[hsl(var(--ink))]" : "text-white";
  const mutedColor = isLight ? "text-black/55" : "text-white/60";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, delay: 0.06 * index + 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`${toneBg[product.cardTone]} ${textColor} flex flex-col group relative overflow-hidden`}
    >
      {/* image area */}
      <div
        className={`relative aspect-square overflow-hidden ${
          isLight ? "bg-white" : "bg-white/[0.96]"
        }`}
      >
        <img
          src={product.image}
          alt={product.name + (product.italicWord ? " " + product.italicWord : "")}
          className="absolute inset-0 w-full h-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {/* mono pagination */}
        <span className={`absolute top-2 left-2 font-mono text-[10px] tabular-nums ${
          isLight ? "text-black/45" : "text-black/45"
        }`}>
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        {product.badge && (
          <span className="absolute top-2 right-2 bg-[hsl(var(--gold))] text-black px-1.5 py-0.5 text-[9px] font-bold tracking-[0.16em] uppercase">
            {product.badge}
          </span>
        )}
      </div>

      {/* meta */}
      <div className="p-3 flex flex-col gap-2 flex-1">
        <p className={`eyebrow ${mutedColor}`}>{product.category}</p>
        <h3 className="font-serif text-lg leading-[1.05]">
          {product.name}
          {product.italicWord && (
            <>
              {" "}
              <em className={`italic font-normal ${isLight ? "text-[hsl(var(--blood))]" : "text-[hsl(var(--gold))]"}`}>
                {product.italicWord}
              </em>
            </>
          )}
        </h3>

        <p className={`text-[11px] leading-snug ${mutedColor} line-clamp-2`}>
          {product.qualifier}
        </p>

        {/* price stack */}
        <div className="mt-1 flex items-baseline gap-2">
          <span className={`font-mono text-base tabular-nums ${isLight ? "text-black/40 line-through" : "text-white/40 line-through"}`}>
            ${product.retail}
          </span>
          <span className={`font-mono text-xl tabular-nums font-bold ${
            isLight ? "text-[hsl(var(--blood))]" : "text-[hsl(var(--gold))]"
          }`}>
            ${product.member}
          </span>
        </div>

        {/* CTA */}
        <button
          onClick={onAdd}
          className={`mt-2 flex items-center justify-between px-3 py-2.5 transition-all active:scale-[0.97] ${
            added
              ? "bg-[hsl(var(--gold))] text-black"
              : isLight
              ? "bg-[hsl(var(--ink))] text-white hover:bg-black"
              : "bg-white text-[hsl(var(--ink))] hover:bg-[hsl(var(--gold))]"
          }`}
        >
          <span className="font-bold text-[11px] uppercase tracking-[0.16em]">
            {added ? "Added" : "Add"}
          </span>
          {added ? (
            <Check className="w-4 h-4" strokeWidth={2.5} />
          ) : (
            <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
          )}
        </button>
      </div>
    </motion.article>
  );
}

/* ---------------- Pickup step ---------------- */

function PickupStep({ n, text }: { n: string; text: string }) {
  return (
    <li className="flex gap-4">
      <span className="font-mono text-[hsl(var(--gold))] tabular-nums shrink-0 w-5 pt-0.5">{n}</span>
      <span>{text}</span>
    </li>
  );
}

/* ---------------- Cart drawer ---------------- */

function CartDrawer({
  open,
  onClose,
  items,
  subtotal,
  onDecrement,
}: {
  open: boolean;
  onClose: () => void;
  items: { id: string; name: string; price: number; quantity: number }[];
  subtotal: number;
  onDecrement: (id: string) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // Close on Escape, autofocus close button when open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="absolute inset-0 bg-black/70 z-[60]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Merch cart"
            className="absolute bottom-0 left-0 right-0 bg-[hsl(var(--ink))] text-white z-[60] max-h-[80%] flex flex-col"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-6 pt-6 pb-4 flex items-start justify-between border-b border-white/10">
              <div>
                <p className="eyebrow text-[hsl(var(--gold))] mb-1">Your Cart</p>
                <h2 className="font-serif text-3xl leading-none">
                  Pickup at <em className="italic font-normal text-[hsl(var(--gold))]">host desk.</em>
                </h2>
              </div>
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label="Close cart"
                className="p-1 -mr-1 text-white/60 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              {items.length === 0 ? (
                <p className="text-sm text-white/55 italic font-serif text-center py-10">
                  No merch yet. Add a piece from the shop.
                </p>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b border-white/10 pb-3"
                  >
                    <div>
                      <p className="font-serif text-base">{item.name}</p>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-white/45 mt-0.5 font-mono">
                        Qty {item.quantity} · ${item.price} ea
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-base tabular-nums text-[hsl(var(--gold))]">
                        ${item.price * item.quantity}
                      </span>
                      <button
                        onClick={() => onDecrement(item.id)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="text-white/40 hover:text-[hsl(var(--blood))] w-7 h-7 flex items-center justify-center border border-white/15 hover:border-[hsl(var(--blood))]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="px-6 pt-4 pb-6 border-t border-white/10 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow text-white/60">Subtotal</span>
                <span className="font-mono text-2xl tabular-nums text-[hsl(var(--gold))]">
                  ${subtotal}
                </span>
              </div>
              <button
                disabled={items.length === 0}
                className="w-full bg-[hsl(var(--gold))] text-black py-4 font-bold text-sm uppercase tracking-[0.18em] flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[hsl(var(--gold))]/90 transition-colors"
              >
                Reserve for Pickup
                <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
              </button>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 text-center">
                Pay at the host desk when you check in.
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
