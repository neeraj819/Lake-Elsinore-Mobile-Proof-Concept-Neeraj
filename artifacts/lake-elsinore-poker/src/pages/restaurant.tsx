import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Tv,
  Clock,
  Flame,
  Beer,
  MapPin,
  Phone,
  Trophy,
} from "lucide-react";

// Day-aware open windows. Hours stored as minutes since midnight (local time).
// "close" > 24*60 means it spills into the next day.
const OPEN_WINDOWS: Record<number, { open: number; close: number }> = {
  0: { open: 10 * 60, close: 24 * 60 },          // Sunday 10A – 12A
  1: { open: 11 * 60, close: 24 * 60 },          // Mon 11A – 12A
  2: { open: 11 * 60, close: 24 * 60 },          // Tue 11A – 12A
  3: { open: 11 * 60, close: 24 * 60 },          // Wed 11A – 12A
  4: { open: 11 * 60, close: 24 * 60 },          // Thu 11A – 12A
  5: { open: 11 * 60, close: 26 * 60 },          // Fri 11A – 2A (next day)
  6: { open: 11 * 60, close: 26 * 60 },          // Sat 11A – 2A (next day)
};

function isOpenNow(now: Date): boolean {
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const today = OPEN_WINDOWS[day];
  if (today && minutes >= today.open && minutes < today.close) return true;
  // Check if yesterday's window spilled past midnight
  const yesterdayDay = (day + 6) % 7;
  const yesterday = OPEN_WINDOWS[yesterdayDay];
  if (yesterday && yesterday.close > 24 * 60) {
    const overflowEnd = yesterday.close - 24 * 60;
    if (minutes < overflowEnd) return true;
  }
  return false;
}

type MenuItem = {
  id: string;
  name: string;
  italicWord?: string;
  desc: string;
  price: number;
  badge?: string;
  category: "Plates" | "Sides" | "Bar";
  tone: "bone" | "ink" | "navy" | "blood";
};

const MENU: MenuItem[] = [
  {
    id: "smash-burger",
    name: "Turf Club",
    italicWord: "Smash.",
    desc: "Double smashed wagyu, cheddar, special sauce, brioche bun.",
    price: 17,
    badge: "Signature",
    category: "Plates",
    tone: "ink",
  },
  {
    id: "wings",
    name: "Sports Grill",
    italicWord: "Wings.",
    desc: "One pound, jumbo. Pick: buffalo, dry rub, gold-honey, or sweet heat.",
    price: 14,
    category: "Plates",
    tone: "blood",
  },
  {
    id: "tri-tip",
    name: "Tri-Tip",
    italicWord: "Plate.",
    desc: "Slow-roasted Santa Maria style, garlic toast, beans, slaw.",
    price: 22,
    badge: "Late Night",
    category: "Plates",
    tone: "navy",
  },
  {
    id: "nachos",
    name: "Turf",
    italicWord: "Nachos.",
    desc: "Carne asada, queso, pickled jalapeño, crema, lime.",
    price: 13,
    category: "Sides",
    tone: "bone",
  },
];

const SCHEDULE = [
  { time: "5:30 PM", league: "NBA", matchup: "Lakers vs Suns", channel: "TNT" },
  { time: "7:00 PM", league: "NHL", matchup: "Kings vs Oilers", channel: "ESPN" },
  { time: "8:15 PM", league: "MLB", matchup: "Dodgers vs Giants", channel: "FS1" },
];

const HOURS = [
  { day: "Mon – Thu", open: "11:00 AM", close: "12:00 AM" },
  { day: "Fri – Sat", open: "11:00 AM", close: "2:00 AM" },
  { day: "Sunday", open: "10:00 AM", close: "12:00 AM" },
];

export default function Restaurant() {
  // Live open status — recomputed every minute so it stays accurate at hour boundaries.
  const [isOpen, setIsOpen] = useState(() => isOpenNow(new Date()));
  useEffect(() => {
    const tick = () => setIsOpen(isOpenNow(new Date()));
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col min-h-full bg-background pb-12">
      {/* Cover */}
      <header className="relative bg-[hsl(var(--blood))] text-white px-6 pt-14 pb-10 overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, hsl(var(--gold)) 0 1px, transparent 1px 18px)",
          }}
        />

        <motion.div
          className="flex items-center justify-between mb-6 relative"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-white/80 tabular-nums">01</span>
            <div className="h-[2px] w-6 mb-1 bg-white/80" />
            <p className="eyebrow text-white/90">Dine · CJ's Sports Grill</p>
          </div>

          {/* Live status */}
          <motion.span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] uppercase ${
              isOpen ? "bg-[hsl(var(--gold))] text-black" : "bg-black/40 text-white/80"
            }`}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <motion.span
              className={`inline-block w-1.5 h-1.5 rounded-full ${
                isOpen ? "bg-black" : "bg-white/60"
              }`}
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
            {isOpen ? "Open Now" : "Closed"}
          </motion.span>
        </motion.div>

        <motion.h1
          className="font-serif text-[4.5rem] leading-[0.82] tracking-tight relative"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          Plate up.<br />
          <em className="italic font-normal text-[hsl(var(--gold))]">Tune in.</em>
        </motion.h1>

        <motion.p
          className="font-serif text-base italic text-white/85 mt-3 max-w-[32ch] relative"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
        >
          CJ's Sports Grill &amp; Turf Club — twenty-two screens, full bar, kitchen open late.
        </motion.p>

        {/* meta line */}
        <motion.div
          className="flex items-center gap-4 mt-6 pt-4 border-t border-white/15 relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div>
            <p className="eyebrow text-white/55 mb-1">Today</p>
            <p className="font-mono text-sm tabular-nums">11A – 2A</p>
          </div>
          <div className="w-px h-7 bg-white/15" />
          <div>
            <p className="eyebrow text-white/55 mb-1">Walk</p>
            <p className="font-mono text-sm tabular-nums">In casino</p>
          </div>
          <div className="w-px h-7 bg-white/15" />
          <div>
            <p className="eyebrow text-white/55 mb-1">Wait</p>
            <p className="font-mono text-sm tabular-nums">~12 min</p>
          </div>
        </motion.div>
      </header>

      {/* Sports schedule */}
      <section className="px-5 pt-10">
        <div className="flex items-baseline justify-between mb-5">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[hsl(var(--gold))] tabular-nums">02</span>
            <div className="rule-gold h-[2px] w-6 mb-1" />
            <h3 className="font-serif text-2xl text-white tracking-tight">On the Big Board.</h3>
          </div>
          <span className="eyebrow text-muted-foreground">Tonight</span>
        </div>

        <div className="space-y-2">
          {SCHEDULE.map((g, i) => (
            <motion.div
              key={g.matchup}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.08 * i + 0.3 }}
              className="bg-card border-l-4 border-[hsl(var(--gold))] px-4 py-3 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-mono text-sm text-white tabular-nums">{g.time}</p>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[hsl(var(--gold))] mt-0.5">
                    {g.league}
                  </p>
                </div>
                <div className="w-px h-9 bg-white/10" />
                <div>
                  <p className="font-serif text-base text-white leading-tight">{g.matchup}</p>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mt-0.5">
                    Channel · {g.channel}
                  </p>
                </div>
              </div>
              <Tv className="w-4 h-4 text-muted-foreground" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Menu */}
      <section className="px-5 pt-10">
        <div className="flex items-baseline gap-3 mb-5">
          <span className="font-mono text-xs text-[hsl(var(--gold))] tabular-nums">03</span>
          <div className="rule-gold h-[2px] w-6 mb-1" />
          <h3 className="font-serif text-2xl text-white tracking-tight">From the Kitchen.</h3>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {MENU.map((m, i) => (
            <MenuCard key={m.id} item={m} index={i} />
          ))}
        </div>
      </section>

      {/* Hours + contact */}
      <section className="px-5 pt-10">
        <div className="bg-[hsl(var(--ink))] text-white p-5">
          <div className="flex items-baseline gap-3 mb-4">
            <span className="font-mono text-xs text-[hsl(var(--gold))] tabular-nums">04</span>
            <div className="rule-gold h-[2px] w-6 mb-1" />
            <p className="eyebrow text-white/80">Hours &amp; Contact</p>
          </div>

          <div className="space-y-2 mb-5">
            {HOURS.map((h) => (
              <div key={h.day} className="flex items-center justify-between text-sm border-b border-white/10 pb-2">
                <span className="font-medium">{h.day}</span>
                <span className="font-mono tabular-nums text-white/70">
                  {h.open} – {h.close}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-sm">
            <a
              href="https://maps.google.com/?q=Lake+Elsinore+Casino"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-white/80 hover:text-[hsl(var(--gold))]"
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Inside Lake Elsinore Casino · Main Floor</span>
            </a>
            <a
              href="tel:+19512453677"
              className="flex items-center gap-3 text-white/80 hover:text-[hsl(var(--gold))]"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span className="font-mono">(951) 245-3677</span>
            </a>
          </div>
        </div>
      </section>

      {/* Order ahead CTA — routes to /food (in-room ordering) */}
      <section className="px-5 pt-6">
        <Link href="/food" className="block">
          <button className="w-full bg-[hsl(var(--gold))] text-black py-4 flex items-center justify-between px-5 hover:bg-[hsl(var(--gold))]/90 transition-colors active:scale-[0.99]">
            <div className="text-left">
              <p className="font-serif text-xl leading-none">
                Order ahead <em className="italic font-normal text-[hsl(var(--blood))]">to your seat.</em>
              </p>
              <p className="text-[10px] uppercase tracking-[0.18em] mt-1.5 opacity-70">
                Skip the wait · charge to room or member account
              </p>
            </div>
            <ArrowUpRight className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </Link>
      </section>

      <p className="px-6 mt-8 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        Menu prices in USD. Schedules subject to change. Prototype only — display.
      </p>
    </div>
  );
}

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const tones: Record<MenuItem["tone"], { bg: string; text: string; muted: string; accent: string }> = {
    bone: {
      bg: "bg-[hsl(var(--bone))]",
      text: "text-[hsl(var(--ink))]",
      muted: "text-black/55",
      accent: "text-[hsl(var(--blood))]",
    },
    ink: {
      bg: "bg-[hsl(var(--ink))]",
      text: "text-white",
      muted: "text-white/55",
      accent: "text-[hsl(var(--gold))]",
    },
    navy: {
      bg: "bg-[hsl(var(--navy))]",
      text: "text-white",
      muted: "text-white/55",
      accent: "text-[hsl(var(--gold))]",
    },
    blood: {
      bg: "bg-[hsl(var(--blood))]",
      text: "text-white",
      muted: "text-white/65",
      accent: "text-[hsl(var(--gold))]",
    },
  };
  const t = tones[item.tone];
  const Icon = item.category === "Plates" ? Flame : item.category === "Bar" ? Beer : Trophy;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.06 * index + 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`${t.bg} ${t.text} p-4 flex flex-col gap-2 relative overflow-hidden`}
    >
      <div className="flex items-center justify-between">
        <div className={`flex items-center gap-1.5 ${t.muted}`}>
          <Icon className="w-3.5 h-3.5" />
          <span className="eyebrow">{item.category}</span>
        </div>
        {item.badge && (
          <span className={`px-1.5 py-0.5 text-[9px] font-bold tracking-[0.16em] uppercase ${
            item.tone === "bone"
              ? "bg-[hsl(var(--blood))] text-white"
              : "bg-[hsl(var(--gold))] text-black"
          }`}>
            {item.badge}
          </span>
        )}
      </div>

      <h4 className="font-serif text-lg leading-[1.05]">
        {item.name}
        {item.italicWord && (
          <>
            {" "}
            <em className={`italic font-normal ${t.accent}`}>{item.italicWord}</em>
          </>
        )}
      </h4>

      <p className={`text-[11px] leading-snug ${t.muted} line-clamp-3 flex-1`}>
        {item.desc}
      </p>

      <div className={`mt-1 pt-2 flex items-center justify-between border-t ${
        item.tone === "bone" ? "border-black/15" : "border-white/15"
      }`}>
        <span className={`font-mono text-base tabular-nums font-bold ${t.accent}`}>
          ${item.price}
        </span>
        <Clock className={`w-3.5 h-3.5 ${t.muted}`} />
      </div>
    </motion.article>
  );
}
