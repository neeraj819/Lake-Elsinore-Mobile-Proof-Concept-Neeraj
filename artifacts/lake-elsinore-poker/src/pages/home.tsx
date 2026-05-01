import { Link } from "wouter";
import { useAppState } from "@/lib/AppStateContext";
import { ArrowUpRight, Users, Coffee, Gift, MessageSquare, Bell, ShoppingBag, BedDouble, UtensilsCrossed } from "lucide-react";
import { motion, useMotionValue, animate } from "framer-motion";
import { useEffect, useState } from "react";
import logoUrl from "@/assets/lake-elsinore-logo.png";
import shopProduct0 from "@/assets/shop/product-0.png";
import shopProduct1 from "@/assets/shop/product-1.png";
import shopProduct2 from "@/assets/shop/product-2.png";
import shopProduct3 from "@/assets/shop/product-3.png";

export default function Home() {
  const { waitlist } = useAppState();

  return (
    <div className="flex flex-col min-h-full pb-8 bg-background">
      {/* Hero Section */}
      <div className="relative h-80 w-full overflow-hidden bg-black">
        <video
          src="/poker-broll.mp4"
          poster="/poker-hero.png"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/30" />
        <div className="absolute top-0 left-0 right-0 p-6 flex justify-center">
          <img
            src={logoUrl}
            alt="Lake Elsinore Casino"
            className="h-16 w-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] brightness-0 invert"
          />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="rule-gold h-[2px] w-8" />
            <p className="eyebrow text-[hsl(var(--gold))]">Poker Room</p>
          </div>
          <h1 className="font-serif text-5xl text-white leading-[0.95] tracking-tight">
            Welcome back,<br /><em className="font-normal italic text-[hsl(var(--gold))]">James.</em>
          </h1>
        </div>
      </div>

      {/* Active Waitlist Banner — bold ink slab */}
      {waitlist ? (
        <Link href="/tables?tab=waitlist">
          <div className="bg-[hsl(var(--blood))] text-white px-6 py-5 flex items-center justify-between cursor-pointer">
            <div>
              <p className="eyebrow opacity-80 mb-1">On the List · {waitlist.gameName}</p>
              <p className="font-serif text-2xl">Position {waitlist.position}</p>
            </div>
            <div className="text-right">
              <p className="eyebrow opacity-80 mb-1">ETA</p>
              <p className="font-serif text-2xl">{waitlist.etaMinutes}m</p>
            </div>
          </div>
        </Link>
      ) : (
        <Link href="/tables?tab=waitlist">
          <div className="bg-[hsl(var(--gold))] text-black px-6 py-5 flex items-center justify-between cursor-pointer group">
            <div>
              <p className="eyebrow opacity-70 mb-1">Skip the host desk</p>
              <p className="font-serif text-2xl">Join a Waitlist</p>
            </div>
            <ArrowUpRight className="w-7 h-7 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.5} />
          </div>
        </Link>
      )}

      {/* === 01 — MEGA BAD BEAT JACKPOT (marquee promotion) === */}
      <BadBeatJackpot />

      <div className="px-5 pt-10 space-y-10">

        {/* Editorial section header */}
        <SectionHeader number="02" label="The Floor" />

        {/* Dynamic animated tiles — each with live data, ambient motion, and microinteractions */}
        <div className="grid grid-cols-2 gap-3">
          <DynamicFloorTile
            href="/tables"
            icon={<Users />}
            label="Tables"
            caption="Live status"
            tone="blood"
            metricLabel="Open seats"
            metricStart={12}
            metricRange={[8, 16]}
            statusLabel="Live"
            index={0}
          />
          <DynamicFloorTile
            href="/food"
            icon={<Coffee />}
            label="Service"
            caption="Order to seat"
            tone="gold"
            metricLabel="Wait"
            metricStart={8}
            metricRange={[4, 12]}
            metricSuffix="m"
            statusLabel="Open"
            index={1}
          />
          <DynamicFloorTile
            href="/promotions"
            icon={<Gift />}
            label="Promos"
            caption="Live offers"
            tone="navy"
            metricLabel="Active"
            metricStart={3}
            metricRange={[2, 5]}
            statusLabel="Hot"
            index={2}
          />
          <DynamicFloorTile
            href="/chat"
            icon={<MessageSquare />}
            label="Desk"
            caption="Talk to a host"
            tone="bone"
            metricLabel="Reply"
            metricStart={1}
            metricRange={[1, 3]}
            metricSuffix="m"
            statusLabel="Ready"
            index={3}
          />
        </div>

        {/* Tonight section */}
        <div>
          <SectionHeader number="03" label="Tonight" rightLink={{ href: "/tournaments", label: "All events" }} />
          <Link href="/tournaments" className="block">
            <article className="relative overflow-hidden bg-[hsl(var(--navy))] cursor-pointer">
              <div className="p-6">
                <div className="flex items-center gap-2 text-[hsl(var(--gold))] mb-4">
                  <div className="rule-gold h-[2px] w-6" />
                  <p className="eyebrow">Tonight · 6:00 PM</p>
                </div>
                <h4 className="font-serif text-4xl text-white leading-[0.95] mb-1">Friday Night<br /><em className="italic font-normal text-[hsl(var(--gold))]">Deep Stack.</em></h4>
                <div className="mt-6 grid grid-cols-3 gap-4 pt-5 border-t border-white/10">
                  <Stat label="Buy-in" value="$150" />
                  <Stat label="Chips" value="25K" />
                  <Stat label="Levels" value="20m" />
                </div>
              </div>
              <div className="bg-[hsl(var(--gold))] text-black px-6 py-4 flex items-center justify-between">
                <span className="font-bold uppercase text-sm tracking-wider">Register Interest</span>
                <ArrowUpRight className="w-5 h-5" strokeWidth={2.5} />
              </div>
            </article>
          </Link>
        </div>

        {/* Signals section */}
        <div>
          <SectionHeader number="04" label="Signals" />
          <Link
            href="/alerts"
            className="block bg-card border-l-4 border-[hsl(var(--blood))] px-5 py-5 flex items-center justify-between cursor-pointer hover:bg-[hsl(var(--navy))] transition-colors"
          >
            <div className="flex items-center gap-4">
              <Bell className="w-5 h-5 text-[hsl(var(--gold))]" />
              <div>
                <p className="font-medium text-white">Smart Game Alerts</p>
                <p className="text-xs text-muted-foreground mt-0.5">Get pinged when a seat opens.</p>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
          </Link>
        </div>

        {/* === 05 The Shop. — merch teaser === */}
        <ShopTeaser />

        {/* === 06 Stay & Dine. — hotel + restaurant === */}
        <StayAndDine />

      </div>
    </div>
  );
}

/* ============================================================
   STAY & DINE — Hotel (Econo Lodge) + Restaurant (CJ's Sports Grill)
   ============================================================ */
function StayAndDine() {
  return (
    <div>
      <SectionHeader number="06" label="Stay & Dine." />
      <div className="space-y-3">
        <AmenityCard
          href="/hotel"
          tone="navy"
          eyebrow="Stay · Econo Lodge"
          title="Sleep in,"
          italic="play late."
          stats={[
            { label: "From", value: "$89/nt" },
            { label: "Walk", value: "4 min" },
            { label: "Pool", value: "Yes" },
          ]}
          icon={<BedDouble className="w-5 h-5" />}
        />
        <AmenityCard
          href="/restaurant"
          tone="blood"
          eyebrow="Dine · CJ's Sports Grill"
          title="Plate up,"
          italic="tune in."
          stats={[
            { label: "Hours", value: "11A – 2A" },
            { label: "Wait", value: "~12m" },
            { label: "Screens", value: "22" },
          ]}
          icon={<UtensilsCrossed className="w-5 h-5" />}
        />
      </div>
    </div>
  );
}

function AmenityCard({
  href,
  tone,
  eyebrow,
  title,
  italic,
  stats,
  icon,
}: {
  href: string;
  tone: "navy" | "blood";
  eyebrow: string;
  title: string;
  italic: string;
  stats: { label: string; value: string }[];
  icon: React.ReactNode;
}) {
  const bg = tone === "navy" ? "bg-[hsl(var(--navy))]" : "bg-[hsl(var(--blood))]";
  return (
    <Link href={href} className="block">
      <article className={`${bg} text-white relative overflow-hidden group cursor-pointer`}>
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, hsl(var(--gold)) 0 1px, transparent 1px 18px)",
          }}
        />
        <div className="relative p-5">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3 text-white/90">
              <div className="bg-[hsl(var(--gold))] text-black w-9 h-9 flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4">
                {icon}
              </div>
              <p className="eyebrow">{eyebrow}</p>
            </div>
            <ArrowUpRight
              className="w-5 h-5 text-white/60 group-hover:text-[hsl(var(--gold))] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
              strokeWidth={2.5}
            />
          </div>

          <h4 className="font-serif text-3xl leading-[0.95]">
            {title}
            <br />
            <em className="italic font-normal text-[hsl(var(--gold))]">{italic}</em>
          </h4>

          <div className="mt-5 grid grid-cols-3 gap-4 pt-4 border-t border-white/15">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="eyebrow text-white/45 mb-1">{s.label}</p>
                <p className="font-mono text-sm tabular-nums text-white">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}

/* ============================================================
   SHOP TEASER — horizontal scroll preview of merch
   ============================================================ */
function ShopTeaser() {
  const shopItems = [
    { name: "CJ's Zip-Up", italic: "Hoodie.", price: 40, image: shopProduct0, tone: "bone" as const },
    { name: "Lake Elsinore", italic: "Jacket.", price: 62, image: shopProduct1, tone: "ink" as const },
    { name: "Casino Tee.", italic: undefined, price: 18, image: shopProduct2, tone: "blood" as const },
    { name: "Catch the", italic: "Dodger.", price: 18, image: shopProduct3, tone: "navy" as const },
  ];

  return (
    <div>
      <SectionHeader number="05" label="The Shop." rightLink={{ href: "/shop", label: "View all" }} />

      {/* Hero CTA strip */}
      <Link href="/shop" className="block">
        <div className="bg-[hsl(var(--ink))] text-white px-5 py-5 flex items-center justify-between mb-3 group hover:bg-black transition-colors">
          <div className="flex items-center gap-4">
            <div className="bg-[hsl(var(--gold))] text-black w-10 h-10 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" strokeWidth={2.25} />
            </div>
            <div>
              <p className="font-serif text-lg leading-none">
                Outfit your <em className="italic font-normal text-[hsl(var(--gold))]">run.</em>
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/55 mt-1.5">
                Members save 10% · Pickup at host desk
              </p>
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-white/60 group-hover:text-[hsl(var(--gold))] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" strokeWidth={2.5} />
        </div>
      </Link>

      {/* Horizontal scroll shelf */}
      <div className="-mx-5 overflow-x-auto hide-scrollbar">
        <div className="flex gap-3 px-5 pb-1">
          {shopItems.map((item, i) => (
            <Link key={i} href="/shop" className="shrink-0 w-[150px]">
              <ShopTeaserCard item={item} index={i} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function ShopTeaserCard({
  item,
  index,
}: {
  item: { name: string; italic?: string; price: number; image: string; tone: "bone" | "ink" | "blood" | "navy" };
  index: number;
}) {
  const toneBg: Record<typeof item.tone, string> = {
    bone: "bg-[hsl(var(--bone))]",
    ink: "bg-[hsl(var(--ink))]",
    blood: "bg-[hsl(var(--blood))]",
    navy: "bg-[hsl(var(--navy))]",
  };
  const isLight = item.tone === "bone";
  const accent = isLight ? "text-[hsl(var(--blood))]" : "text-[hsl(var(--gold))]";

  return (
    <motion.div
      initial={{ y: 12 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className={`${toneBg[item.tone]} ${isLight ? "text-[hsl(var(--ink))]" : "text-white"} flex flex-col`}
    >
      <div className="aspect-square bg-white/95 relative overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="absolute inset-0 w-full h-full object-contain p-2"
        />
        <span className="absolute top-1.5 left-1.5 font-mono text-[9px] tabular-nums text-black/50">
          {String(index + 1).padStart(2, "0")} / 04
        </span>
      </div>
      <div className="p-2.5">
        <p className="font-serif text-sm leading-tight">
          {item.name}
          {item.italic && <> <em className={`italic font-normal ${accent}`}>{item.italic}</em></>}
        </p>
        <p className={`font-mono text-sm tabular-nums font-bold mt-1 ${accent}`}>
          ${item.price}
        </p>
      </div>
    </motion.div>
  );
}

/* ============================================================
   MEGA BAD BEAT JACKPOT — bold editorial promo block (animated)
   ============================================================ */
function BadBeatJackpot() {
  const megaLetters = "MEGA".split("");

  return (
    <section className="bg-[hsl(var(--blood))] text-white mt-px overflow-hidden">
      {/* Header */}
      <div className="px-6 pt-10 pb-6">
        <motion.div
          className="flex items-center justify-between mb-5"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-white/70">01</span>
            <motion.div
              className="h-[2px] bg-white/70 mb-1"
              initial={{ width: 0 }}
              animate={{ width: 24 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            />
            <p className="eyebrow text-white/90 flex items-center gap-2">
              <motion.span
                className="inline-block w-1.5 h-1.5 rounded-full bg-[hsl(var(--gold))]"
                animate={{ opacity: [1, 0.3, 1], scale: [1, 0.85, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
              Live Promotion
            </p>
          </div>
          <motion.span
            className="bg-[hsl(var(--gold))] text-black px-2.5 py-1 text-[10px] font-bold tracking-[0.2em] uppercase"
            initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
          >
            Featured
          </motion.span>
        </motion.div>

        {/* MEGA — letter stagger drop, solid gold, with sheen sweep overlay */}
        <h2
          aria-label="MEGA"
          className="font-serif text-[5.5rem] leading-[0.78] tracking-tight inline-block mega-wrap"
        >
          {megaLetters.map((letter, i) => (
            <motion.span
              key={i}
              className="inline-block text-[hsl(var(--gold))]"
              initial={{ y: 80, opacity: 0, rotate: 6 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2 + i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {letter}
            </motion.span>
          ))}
        </h2>

        <motion.h3
          className="font-serif text-3xl leading-[0.95] mt-2 italic font-normal text-white"
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          Bad Beat<br />Jackpot.
        </motion.h3>

        {/* Splits — counters (always visible; subtle slide-in) */}
        <motion.div
          className="mt-6 pt-5 border-t border-white/20 grid grid-cols-3 gap-3 text-center"
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.4, delay: 0.45 }}
        >
          <SplitCount pct={40} label="Losing Hand" delay={0.5} />
          <SplitCount pct={20} label="Winning Hand" delay={0.6} />
          <SplitCount pct={40} label="Table Share" delay={0.7} />
        </motion.div>
      </div>

      {/* Featured tier — Hold'em (gold slab, animated $) */}
      <motion.div
        className="bg-[hsl(var(--gold))] text-black px-6 py-7"
        initial={{ y: 16 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center justify-between mb-2">
          <p className="eyebrow opacity-70">Top Jackpot</p>
          <p className="font-mono text-[10px] opacity-60">01 / 04</p>
        </div>
        <div className="flex items-end justify-between gap-4">
          <h4 className="font-serif text-4xl leading-none">Hold'em</h4>
          <p className="font-serif text-5xl leading-none tracking-tight tabular-nums">
            $<InViewCount to={75000} delay={0.55} duration={1.2} />
          </p>
        </div>
        <p className="mt-4 pt-4 border-t border-black/15 text-xs leading-relaxed">
          <span className="font-bold uppercase tracking-wider">Qualifier · </span>
          4 of a kind beaten or better. Both hole cards must play.
        </p>
      </motion.div>

      {/* Other tiers */}
      <JackpotRow num="02" game="Omaha Hi/Lo" amount={35000} qualifier="4 Queens beaten or better" tone="bone" delay={0.55} />
      <JackpotRow num="03" game="PLO" amount={25000} qualifier="4 Queens beaten or better" tone="navy" delay={0.65} />
      <JackpotRow num="04" game="Stud" amount={15000} qualifier="4 of a kind beaten or better" tone="ink" delay={0.75} />

      {/* Disclaimer */}
      <motion.div
        className="bg-black text-white/55 px-6 py-5 border-t border-white/10"
        initial={{ y: 8 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, delay: 0.85 }}
      >
        <p className="font-bold tracking-[0.2em] uppercase text-[10px] text-[hsl(var(--gold))] mb-3">
          Please Gamble Responsibly · 1-800-GAMBLER · GEAR-001421
        </p>
        <p className="text-[10px] font-mono leading-relaxed">
          Management reserves the right to cancel, modify or alter this promotion at its sole discretion within the guidelines of the BGC. Both hole cards must play (Hold'em / Omaha). Kickers must beat the board. Ties do not qualify. Losing hand must be the second-best hand to qualify. Tournament games do not qualify. No missed blind buttons to be eligible for table share. All jackpots and qualified promotions — no purchase necessary. See floor person for details.
        </p>
      </motion.div>
    </section>
  );
}

function SplitCount({ pct, label, delay }: { pct: number; label: string; delay: number }) {
  return (
    <div>
      <p className="font-serif text-2xl leading-none tabular-nums">
        <InViewCount to={pct} delay={delay} duration={1.0} />%
      </p>
      <p className="text-[9px] uppercase tracking-[0.18em] font-bold mt-1.5 opacity-80">{label}</p>
    </div>
  );
}

function JackpotRow({
  num,
  game,
  amount,
  qualifier,
  tone,
  delay,
}: {
  num: string;
  game: string;
  amount: number;
  qualifier: string;
  tone: "bone" | "navy" | "ink";
  delay: number;
}) {
  const toneClass = {
    bone: "bg-[hsl(var(--bone))] text-black",
    navy: "bg-[hsl(var(--navy))] text-white",
    ink: "bg-black text-white",
  }[tone];
  const subtleColor = tone === "bone" ? "opacity-60" : "opacity-65";
  const ruleColor = tone === "bone" ? "border-black/15" : "border-white/15";

  return (
    <motion.div
      className={`${toneClass} px-6 py-5`}
      initial={{ y: 16 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className={`font-mono text-[10px] mb-1 ${subtleColor}`}>{num}</p>
          <h4 className="font-serif text-2xl leading-none">{game}</h4>
        </div>
        <p className="font-serif text-3xl leading-none tracking-tight tabular-nums">
          $<InViewCount to={amount} delay={delay + 0.1} duration={1.2} />
        </p>
      </div>
      <p className={`mt-3 pt-3 border-t ${ruleColor} text-[11px] leading-relaxed ${subtleColor}`}>
        <span className="font-bold uppercase tracking-wider">Qualifier · </span>
        {qualifier}
      </p>
    </motion.div>
  );
}

/* InViewCount — animates an integer from 0 to `to` on mount with optional delay.
   Defensive: renders the final value immediately as a fallback so the number is
   never blank if framer-motion's rAF is throttled (common in inactive iframes).
   The count-up is purely polish that overrides the displayed value if it runs. */
function InViewCount({
  to,
  delay = 0,
  duration = 1.2,
}: {
  to: number;
  delay?: number;
  duration?: number;
}) {
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(() => to.toLocaleString());

  useEffect(() => {
    // Reset to 0 then animate up. If rAF is throttled this never runs visibly,
    // and the initial display value (final number) remains correct.
    setDisplay("0");
    const controls = animate(mv, to, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest).toLocaleString()),
      onComplete: () => setDisplay(to.toLocaleString()),
    });
    // Safety: snap to final after duration + delay + 500ms buffer in case rAF
    // gets throttled mid-animation.
    const safety = window.setTimeout(
      () => setDisplay(to.toLocaleString()),
      (delay + duration) * 1000 + 500,
    );
    return () => {
      controls.stop();
      window.clearTimeout(safety);
    };
  }, [to, delay, duration, mv]);

  return <span>{display}</span>;
}

function SectionHeader({ number, label, rightLink }: { number: string; label: string; rightLink?: { href: string; label: string } }) {
  return (
    <div className="flex items-end justify-between mb-4">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs text-[hsl(var(--gold))] tabular-nums">{number}</span>
        <div className="rule-gold h-[2px] w-6 mb-1" />
        <h3 className="font-serif text-2xl text-white tracking-tight">{label}</h3>
      </div>
      {rightLink && (
        <Link href={rightLink.href}>
          <span className="eyebrow text-muted-foreground hover:text-white transition-colors cursor-pointer">{rightLink.label}</span>
        </Link>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="eyebrow text-white/50 mb-1">{label}</p>
      <p className="font-serif text-xl text-white">{value}</p>
    </div>
  );
}

/* ============================================================
   DynamicFloorTile — animated, live-data tile button.
   - Mount: staggered rise/fade
   - Always: pulsing status dot, ambient pattern, drifting metric
   - Hover/focus: lift, gold sweep, icon scale, arrow slide
   - Tap: scale-down + brief gold flash
   ============================================================ */
type TileTone = "gold" | "blood" | "navy" | "bone";

function DynamicFloorTile({
  href,
  icon,
  label,
  caption,
  tone,
  metricLabel,
  metricStart,
  metricRange,
  metricSuffix = "",
  statusLabel,
  index,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  caption: string;
  tone: TileTone;
  metricLabel: string;
  metricStart: number;
  metricRange: [number, number];
  metricSuffix?: string;
  statusLabel: string;
  index: number;
}) {
  // Live drifting metric — small ±1 changes every 4-6s for a "live" feel.
  const [metric, setMetric] = useState(metricStart);
  useEffect(() => {
    const tick = () => {
      setMetric((prev) => {
        const delta = Math.random() < 0.5 ? -1 : 1;
        const next = prev + delta;
        if (next < metricRange[0]) return metricRange[0] + 1;
        if (next > metricRange[1]) return metricRange[1] - 1;
        return next;
      });
    };
    const id = setInterval(tick, 4500 + index * 700);
    return () => clearInterval(id);
  }, [metricRange, index]);

  // Tile palette per tone.
  const palette: Record<
    TileTone,
    { bg: string; text: string; muted: string; accent: string; dot: string; iconBg: string; sweep: string; bar: string; isLight: boolean }
  > = {
    blood: {
      bg: "bg-[hsl(var(--blood))]",
      text: "text-white",
      muted: "text-white/65",
      accent: "text-[hsl(var(--gold))]",
      dot: "bg-[hsl(var(--gold))]",
      iconBg: "bg-white/10 text-white",
      sweep: "from-transparent via-white/15 to-transparent",
      bar: "bg-[hsl(var(--gold))]",
      isLight: false,
    },
    gold: {
      bg: "bg-[hsl(var(--gold))]",
      text: "text-black",
      muted: "text-black/55",
      accent: "text-[hsl(var(--blood))]",
      dot: "bg-[hsl(var(--blood))]",
      iconBg: "bg-black/10 text-black",
      sweep: "from-transparent via-white/40 to-transparent",
      bar: "bg-black",
      isLight: true,
    },
    navy: {
      bg: "bg-[hsl(var(--navy))]",
      text: "text-white",
      muted: "text-white/55",
      accent: "text-[hsl(var(--gold))]",
      dot: "bg-[hsl(var(--gold))]",
      iconBg: "bg-[hsl(var(--gold))]/15 text-[hsl(var(--gold))]",
      sweep: "from-transparent via-[hsl(var(--gold))]/20 to-transparent",
      bar: "bg-[hsl(var(--gold))]",
      isLight: false,
    },
    bone: {
      bg: "bg-[hsl(var(--bone))]",
      text: "text-[hsl(var(--ink))]",
      muted: "text-black/55",
      accent: "text-[hsl(var(--blood))]",
      dot: "bg-[hsl(var(--blood))]",
      iconBg: "bg-black/10 text-[hsl(var(--ink))]",
      sweep: "from-transparent via-black/10 to-transparent",
      bar: "bg-[hsl(var(--ink))]",
      isLight: true,
    },
  };
  const p = palette[tone];

  // Tone-specific ambient background pattern (purely decorative).
  const ambientPattern = (() => {
    if (tone === "blood") {
      return "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.12) 1px, transparent 1.5px)";
    }
    if (tone === "gold") {
      return "repeating-linear-gradient(45deg, rgba(0,0,0,0.06) 0 1px, transparent 1px 12px)";
    }
    if (tone === "navy") {
      return "radial-gradient(circle at 1px 1px, hsl(var(--gold) / 0.20) 1px, transparent 1.5px)";
    }
    return "repeating-linear-gradient(0deg, rgba(0,0,0,0.05) 0 1px, transparent 1px 8px)";
  })();
  const ambientSize = tone === "gold" ? "auto" : tone === "bone" ? "auto" : "12px 12px";

  return (
    <motion.div
      initial={{ y: 14 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.55, delay: 0.06 * index + 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.96 }}
      className="relative"
    >
      <Link
        href={href}
        aria-label={`${label} — ${caption}. ${metricLabel} ${metric}${metricSuffix}.`}
        className={`${p.bg} ${p.text} w-full aspect-square p-4 flex flex-col justify-between text-left relative overflow-hidden cursor-pointer block group focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))] focus-visible:ring-offset-2 focus-visible:ring-offset-background`}
      >
        {/* Ambient background pattern */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: ambientPattern, backgroundSize: ambientSize }}
        />

        {/* Slow ambient glow drift — keeps tile feeling alive */}
        <motion.div
          aria-hidden
          className={`absolute -inset-[40%] pointer-events-none bg-gradient-radial ${
            tone === "gold" || tone === "bone" ? "opacity-[0.18]" : "opacity-[0.22]"
          }`}
          style={{
            background:
              tone === "gold" || tone === "bone"
                ? "radial-gradient(circle, rgba(0,0,0,0.18) 0%, transparent 55%)"
                : "radial-gradient(circle, rgba(255,255,255,0.18) 0%, transparent 55%)",
          }}
          animate={{
            x: ["-15%", "15%", "-15%"],
            y: ["10%", "-10%", "10%"],
          }}
          transition={{
            duration: 9 + index * 1.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Hover sweep — diagonal gold/light shimmer that crosses the tile */}
        <span
          aria-hidden
          className={`absolute inset-y-0 -left-1/3 w-1/2 pointer-events-none bg-gradient-to-r ${p.sweep} opacity-0 group-hover:opacity-100 group-hover:animate-tile-sweep`}
          style={{ transform: "skewX(-20deg)" }}
        />

        {/* Top row: icon + status pill */}
        <div className="relative flex items-start justify-between">
          <motion.div
            className={`${p.iconBg} w-10 h-10 flex items-center justify-center [&>svg]:w-5 [&>svg]:h-5`}
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 3.2 + index * 0.4, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.08, rotate: -2 }}
          >
            {icon}
          </motion.div>
          <div className={`flex items-center gap-1.5 ${p.muted}`}>
            <motion.span
              className={`inline-block w-1.5 h-1.5 rounded-full ${p.dot}`}
              animate={{ opacity: [1, 0.25, 1], scale: [1, 1.25, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="text-[9px] font-bold tracking-[0.18em] uppercase">
              {statusLabel}
            </span>
          </div>
        </div>

        {/* Live metric — tabular nums tick smoothly */}
        <div className="relative flex items-end justify-between">
          <div>
            <motion.p
              key={metric}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={`font-mono text-3xl tabular-nums font-bold leading-none ${p.accent}`}
            >
              {metric}
              <span className="text-base font-medium">{metricSuffix}</span>
            </motion.p>
            <p className={`text-[9px] uppercase tracking-[0.18em] mt-1 ${p.muted}`}>
              {metricLabel}
            </p>
          </div>
        </div>

        {/* Bottom: label + caption + arrow */}
        <div className="relative flex items-end justify-between gap-2">
          <div>
            <p className="font-serif text-xl leading-none mb-1">{label}</p>
            <p className={`text-[9px] uppercase tracking-[0.18em] font-medium ${p.muted}`}>
              {caption}
            </p>
          </div>
          <ArrowUpRight
            className={`w-4 h-4 ${p.accent} opacity-60 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all`}
            strokeWidth={2.5}
          />
        </div>

        {/* Bottom intensity bar — fills then drains continuously */}
        <motion.div
          aria-hidden
          className={`absolute bottom-0 left-0 h-[2px] ${p.bar} pointer-events-none`}
          initial={{ width: "8%" }}
          animate={{ width: ["8%", "100%", "8%"] }}
          transition={{
            duration: 5 + index * 0.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </Link>
    </motion.div>
  );
}
