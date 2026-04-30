import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BedDouble,
  Wifi,
  Coffee,
  Car,
  Dog,
  Waves,
  MapPin,
  Phone,
  Check,
} from "lucide-react";

type Room = {
  id: string;
  name: string;
  italicWord?: string;
  rate: number;
  beds: string;
  size: string;
  badge?: string;
  features: string[];
  tone: "ink" | "navy" | "gold";
};

const ROOMS: Room[] = [
  {
    id: "standard-queen",
    name: "Standard",
    italicWord: "Queen.",
    rate: 89,
    beds: "1 Queen",
    size: "240 sq ft",
    features: ["Wifi", "Breakfast", "Workspace"],
    tone: "ink",
  },
  {
    id: "double-queen",
    name: "Double",
    italicWord: "Queen.",
    rate: 109,
    beds: "2 Queen",
    size: "320 sq ft",
    badge: "Most Booked",
    features: ["Wifi", "Breakfast", "Mini fridge", "Sleeps 4"],
    tone: "navy",
  },
  {
    id: "king-suite",
    name: "King",
    italicWord: "Suite.",
    rate: 139,
    beds: "1 King",
    size: "420 sq ft",
    badge: "Late Checkout",
    features: ["Wifi", "Breakfast", "Sitting area", "Walk-in shower"],
    tone: "gold",
  },
];

const AMENITIES = [
  { icon: Wifi, label: "Free Wifi" },
  { icon: Coffee, label: "Hot Breakfast" },
  { icon: Car, label: "Free Parking" },
  { icon: Waves, label: "Outdoor Pool" },
  { icon: Dog, label: "Pet Friendly" },
  { icon: BedDouble, label: "24h Front Desk" },
];

export default function Hotel() {
  const [reserved, setReserved] = useState<string | null>(null);
  const reserveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Cleanup any pending timer on unmount
  useEffect(() => {
    return () => {
      if (reserveTimer.current) clearTimeout(reserveTimer.current);
    };
  }, []);

  const handleReserve = (id: string) => {
    if (reserveTimer.current) clearTimeout(reserveTimer.current);
    setReserved(id);
    reserveTimer.current = setTimeout(() => {
      setReserved(null);
      reserveTimer.current = null;
    }, 1800);
  };

  return (
    <div className="flex flex-col min-h-full bg-background pb-12">
      {/* Cover */}
      <header className="relative bg-[hsl(var(--navy))] text-white px-6 pt-14 pb-10 overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, hsl(var(--gold)) 0 1px, transparent 1px 24px), repeating-linear-gradient(0deg, hsl(var(--gold)) 0 1px, transparent 1px 24px)",
          }}
        />

        <motion.div
          className="flex items-baseline gap-3 mb-6 relative"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="font-mono text-xs text-[hsl(var(--gold))] tabular-nums">01</span>
          <div className="rule-gold h-[2px] w-6 mb-1" />
          <p className="eyebrow text-white/85">Stay · Econo Lodge</p>
        </motion.div>

        <motion.h1
          className="font-serif text-[4.5rem] leading-[0.82] tracking-tight relative"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          Sleep in.<br />
          <em className="italic font-normal text-[hsl(var(--gold))]">Play late.</em>
        </motion.h1>

        <motion.p
          className="font-serif text-base italic text-white/75 mt-3 max-w-[30ch] relative"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
        >
          Econo Lodge Lake Elsinore Casino — a four-minute walk from the poker room.
        </motion.p>

        {/* meta line */}
        <motion.div
          className="flex items-center gap-4 mt-6 pt-4 border-t border-white/10 relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div>
            <p className="eyebrow text-white/45 mb-1">From</p>
            <p className="font-mono text-sm tabular-nums text-[hsl(var(--gold))]">$89/nt</p>
          </div>
          <div className="w-px h-7 bg-white/10" />
          <div>
            <p className="eyebrow text-white/45 mb-1">Walk</p>
            <p className="font-mono text-sm tabular-nums text-white">4 min</p>
          </div>
          <div className="w-px h-7 bg-white/10" />
          <div>
            <p className="eyebrow text-white/45 mb-1">Check-in</p>
            <p className="font-mono text-sm text-white">3:00 PM</p>
          </div>
        </motion.div>
      </header>

      {/* Rooms */}
      <section className="px-5 pt-10">
        <div className="flex items-baseline gap-3 mb-5">
          <span className="font-mono text-xs text-[hsl(var(--gold))] tabular-nums">02</span>
          <div className="rule-gold h-[2px] w-6 mb-1" />
          <h3 className="font-serif text-2xl text-white tracking-tight">Pick a Room.</h3>
        </div>

        <div className="space-y-3">
          {ROOMS.map((room, i) => (
            <RoomCard
              key={room.id}
              room={room}
              index={i}
              total={ROOMS.length}
              isReserved={reserved === room.id}
              onReserve={() => handleReserve(room.id)}
            />
          ))}
        </div>
      </section>

      {/* Amenities */}
      <section className="px-5 pt-10">
        <div className="flex items-baseline gap-3 mb-5">
          <span className="font-mono text-xs text-[hsl(var(--gold))] tabular-nums">03</span>
          <div className="rule-gold h-[2px] w-6 mb-1" />
          <h3 className="font-serif text-2xl text-white tracking-tight">Included.</h3>
        </div>

        <div className="grid grid-cols-2 gap-px bg-border">
          {AMENITIES.map((a, i) => (
            <motion.div
              key={a.label}
              className="bg-card p-4 flex items-center gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 * i + 0.5 }}
            >
              <a.icon className="w-5 h-5 text-[hsl(var(--gold))]" strokeWidth={1.75} />
              <span className="text-sm text-white">{a.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Address / contact */}
      <section className="px-5 pt-10">
        <div className="bg-[hsl(var(--ink))] text-white border-l-4 border-[hsl(var(--gold))] p-5">
          <div className="flex items-baseline gap-3 mb-3">
            <span className="font-mono text-xs text-[hsl(var(--gold))] tabular-nums">04</span>
            <div className="rule-gold h-[2px] w-6 mb-1" />
            <p className="eyebrow text-white/80">Find it</p>
          </div>
          <h4 className="font-serif text-2xl leading-tight mb-3">
            Econo Lodge<br />
            <em className="italic font-normal text-[hsl(var(--gold))]">Lake Elsinore Casino.</em>
          </h4>
          <div className="space-y-2 text-sm">
            <a
              href="https://maps.google.com/?q=Econo+Lodge+Lake+Elsinore+Casino"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-white/80 hover:text-[hsl(var(--gold))]"
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>20851 Malaga Rd · Lake Elsinore, CA 92530</span>
            </a>
            <a
              href="tel:+19516740111"
              className="flex items-center gap-3 text-white/80 hover:text-[hsl(var(--gold))]"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span className="font-mono">(951) 674-0111</span>
            </a>
          </div>
        </div>
      </section>

      <p className="px-6 mt-8 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        Rates shown are nightly, taxes excluded. Prototype only — no real reservation is made. Subject to availability.
      </p>
    </div>
  );
}

/* ---------------- Room card ---------------- */

function RoomCard({
  room,
  index,
  total,
  isReserved,
  onReserve,
}: {
  room: Room;
  index: number;
  total: number;
  isReserved: boolean;
  onReserve: () => void;
}) {
  const tones: Record<Room["tone"], { bg: string; text: string; muted: string; accent: string; cta: string }> = {
    ink: {
      bg: "bg-[hsl(var(--ink))]",
      text: "text-white",
      muted: "text-white/55",
      accent: "text-[hsl(var(--gold))]",
      cta: "bg-[hsl(var(--gold))] text-black hover:bg-[hsl(var(--gold))]/90",
    },
    navy: {
      bg: "bg-[hsl(var(--navy))]",
      text: "text-white",
      muted: "text-white/55",
      accent: "text-[hsl(var(--gold))]",
      cta: "bg-[hsl(var(--gold))] text-black hover:bg-[hsl(var(--gold))]/90",
    },
    gold: {
      bg: "bg-[hsl(var(--gold))]",
      text: "text-black",
      muted: "text-black/55",
      accent: "text-[hsl(var(--blood))]",
      cta: "bg-black text-[hsl(var(--gold))] hover:bg-[hsl(var(--ink))]",
    },
  };
  const t = tones[room.tone];

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 * index + 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`${t.bg} ${t.text} p-5 relative`}
    >
      {/* eyebrow row */}
      <div className="flex items-center justify-between mb-3">
        <span className={`font-mono text-[10px] tabular-nums ${t.muted}`}>
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        {room.badge && (
          <span className={`px-2 py-0.5 text-[9px] font-bold tracking-[0.18em] uppercase ${
            room.tone === "gold"
              ? "bg-black text-[hsl(var(--gold))]"
              : "bg-[hsl(var(--gold))] text-black"
          }`}>
            {room.badge}
          </span>
        )}
      </div>

      {/* headline */}
      <div className="flex items-end justify-between gap-4 mb-4">
        <h4 className="font-serif text-3xl leading-[0.95]">
          {room.name}
          {room.italicWord && (
            <>
              {" "}
              <em className={`italic font-normal ${t.accent}`}>{room.italicWord}</em>
            </>
          )}
        </h4>
        <div className="text-right shrink-0">
          <p className={`eyebrow ${t.muted} mb-0.5`}>per night</p>
          <p className={`font-mono text-2xl tabular-nums font-bold ${t.accent}`}>
            ${room.rate}
          </p>
        </div>
      </div>

      {/* room facts */}
      <div className={`flex gap-4 text-xs pt-3 border-t ${room.tone === "gold" ? "border-black/15" : "border-white/15"}`}>
        <div>
          <span className={`eyebrow ${t.muted} block mb-0.5`}>Beds</span>
          <span className="font-mono">{room.beds}</span>
        </div>
        <div>
          <span className={`eyebrow ${t.muted} block mb-0.5`}>Size</span>
          <span className="font-mono">{room.size}</span>
        </div>
      </div>

      {/* features */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {room.features.map((f) => (
          <span
            key={f}
            className={`text-[10px] font-medium uppercase tracking-[0.12em] px-2 py-1 ${
              room.tone === "gold"
                ? "bg-black/10 text-black/70"
                : "bg-white/10 text-white/70"
            }`}
          >
            {f}
          </span>
        ))}
      </div>

      {/* CTA */}
      <button
        onClick={onReserve}
        aria-label={`Reserve ${room.name} ${room.italicWord ?? ""} room for $${room.rate} per night`}
        className={`mt-4 w-full flex items-center justify-between px-4 py-3 transition-colors active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))] focus:ring-offset-2 focus:ring-offset-background ${
          isReserved
            ? "bg-[hsl(var(--gold))] text-black"
            : t.cta
        }`}
      >
        <span className="font-bold text-[11px] uppercase tracking-[0.18em]">
          {isReserved ? "Held for tonight" : "Reserve"}
        </span>
        {isReserved ? (
          <Check className="w-4 h-4" strokeWidth={2.5} />
        ) : (
          <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
        )}
      </button>
    </motion.article>
  );
}
