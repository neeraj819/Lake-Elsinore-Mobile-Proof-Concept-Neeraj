import { Link } from "wouter";
import { useAppState } from "@/lib/AppStateContext";
import {
  ArrowUpRight,
  Users,
  Coffee,
  Gift,
  MessageSquare,
  Bell,
  ShoppingBag,
  BedDouble,
  UtensilsCrossed,
  Crown,
  Trophy,
  Sparkles,
  Flame,
  Clock,
  Check,
  Cake,
  UserPlus,
} from "lucide-react";
import { motion, AnimatePresence, useMotionValue, animate } from "framer-motion";
import { useEffect, useState } from "react";
import logoUrl from "@/assets/lake-elsinore-logo.png";
import econoLodgeLogo from "@/assets/econo-lodge-logo.png";
import cjsLogo from "@/assets/cjs-logo-transparent.png";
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

        {/* === 02 Offers & Rewards. — patron engagement module === */}
        <OffersRewards />

        {/* Editorial section header */}
        <SectionHeader number="03" label="The Floor" />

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
          <SectionHeader number="04" label="Tonight" rightLink={{ href: "/tournaments", label: "All events" }} />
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
          <SectionHeader number="05" label="Signals" />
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

        {/* === 06 The Shop. — merch teaser === */}
        <ShopTeaser />

        {/* === 07 Stay & Dine. — hotel + restaurant === */}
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
      <SectionHeader number="07" label="Stay & Dine." />
      <div className="space-y-3">
        <AmenityCard
          href="/hotel"
          tone="navy"
          eyebrow="Stay · Partner Hotel"
          title="Sleep in,"
          italic="play late."
          stats={[
            { label: "From", value: "$89/nt" },
            { label: "Walk", value: "4 min" },
            { label: "Pool", value: "Yes" },
          ]}
          icon={<BedDouble className="w-5 h-5" />}
          logo={{ src: econoLodgeLogo, alt: "Econo Lodge" }}
        />
        <AmenityCard
          href="/restaurant"
          tone="blood"
          eyebrow="Dine · On-Site Grill"
          title="Plate up,"
          italic="tune in."
          stats={[
            { label: "Hours", value: "11A – 2A" },
            { label: "Wait", value: "~12m" },
            { label: "Screens", value: "22" },
          ]}
          icon={<UtensilsCrossed className="w-5 h-5" />}
          logo={{ src: cjsLogo, alt: "CJ's Sports Grill & Turf Club" }}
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
  logo,
}: {
  href: string;
  tone: "navy" | "blood";
  eyebrow: string;
  title: string;
  italic: string;
  stats: { label: string; value: string }[];
  icon: React.ReactNode;
  logo?: { src: string; alt: string };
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
          <div className="flex items-start justify-between mb-4 gap-3">
            <div className="flex items-center gap-3 text-white/90 min-w-0">
              <div className="bg-[hsl(var(--gold))] text-black w-9 h-9 flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4 shrink-0">
                {icon}
              </div>
              <p className="eyebrow truncate">{eyebrow}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {logo && (
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-14 w-auto object-contain block drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
                  loading="lazy"
                />
              )}
              <ArrowUpRight
                className="w-5 h-5 text-white/60 group-hover:text-[hsl(var(--gold))] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                strokeWidth={2.5}
              />
            </div>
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
      <SectionHeader number="06" label="The Shop." rightLink={{ href: "/shop", label: "View all" }} />

      {/* Hero CTA — tactile button with press physics, animated gradient + shine sweep */}
      <Link
        href="/shop"
        aria-label="Outfit your run — shop the merch collection"
        className="block group mb-3 select-none"
      >
        <div
          className="
            relative overflow-hidden rounded-2xl text-white
            bg-gradient-to-br from-[hsl(218_55%_22%)] via-[hsl(var(--navy))] to-[hsl(220_60%_18%)]
            animate-tile-gradient
            transition-[transform,box-shadow] duration-150 ease-out will-change-transform
            translate-y-0 group-hover:-translate-y-0.5 group-active:translate-y-[3px] group-active:scale-[0.985]
          "
          style={{
            boxShadow:
              "0 6px 0 -1px hsl(220 60% 8%), 0 14px 26px -10px hsl(0 0% 0% / 0.55), inset 0 1px 0 hsl(0 0% 100% / 0.12)",
          }}
        >
          {/* Pulsing gold edge ring */}
          <div
            aria-hidden
            className="absolute inset-0 rounded-2xl pointer-events-none animate-tile-edge-glow"
            style={{ boxShadow: "inset 0 0 0 1px hsl(var(--gold) / 0.55)" }}
          />
          {/* Continuous diagonal gold shine sweep */}
          <div
            aria-hidden
            className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none"
          >
            <div
              className="absolute inset-y-0 -left-1/4 w-1/3 animate-tile-shine-loop"
              style={{
                background:
                  "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.22) 50%, transparent)",
              }}
            />
          </div>

          {/* Content */}
          <div className="relative px-4 py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {/* Glassy gold icon chip */}
              <div
                className="bg-[hsl(var(--gold))] text-black w-10 h-10 flex items-center justify-center rounded-xl shrink-0 transition-transform duration-200 group-hover:rotate-[-4deg] group-active:scale-95"
                style={{
                  boxShadow:
                    "inset 0 1px 0 hsl(0 0% 100% / 0.45), inset 0 -1px 0 hsl(0 0% 0% / 0.15), 0 4px 12px hsl(var(--gold) / 0.35)",
                }}
              >
                <ShoppingBag className="w-5 h-5" strokeWidth={2.25} />
              </div>
              <div className="min-w-0">
                <p className="font-serif text-lg leading-none">
                  Outfit your{" "}
                  <em className="italic font-normal text-[hsl(var(--gold))]">
                    run.
                  </em>
                </p>
                <p className="text-[10px] uppercase tracking-[0.14em] text-white/55 mt-1.5">
                  Members save 10% · Pickup at host desk
                </p>
              </div>
            </div>

            {/* Circular arrow chip — flips to solid gold on hover */}
            <div
              className="
                relative w-8 h-8 rounded-full flex items-center justify-center shrink-0
                bg-white/[0.06] border border-white/15
                group-hover:bg-[hsl(var(--gold))] group-hover:border-[hsl(var(--gold))]
                transition-colors duration-200
              "
            >
              <ArrowUpRight
                className="w-4 h-4 text-white/85 group-hover:text-black group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-200"
                strokeWidth={2.5}
              />
            </div>
          </div>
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

  // Tile palette per tone — each tone defines a multi-stop gradient, three
  // shadow states (default, hover-glow, pressed-in), and a tone-matched
  // edge-glow ring color used on hover.
  const palette: Record<
    TileTone,
    {
      gradient: string;        // animated multi-stop gradient
      text: string;
      muted: string;
      accent: string;          // metric + arrow color
      dot: string;             // status dot
      iconBg: string;          // icon container
      iconRing: string;        // soft glow behind icon
      sweep: string;           // hover sweep gradient
      shineDirection: string;  // continuous shine sweep gradient
      shadowDefault: string;   // chunky 3D base shadow (raised)
      shadowHover: string;     // hover glow shadow (lifted + glow)
      shadowPress: string;     // active/press shadow (compressed)
      ringGlow: string;        // pulsing edge ring color (hover)
      isLight: boolean;
    }
  > = {
    blood: {
      gradient:
        "linear-gradient(135deg, hsl(0 75% 28%) 0%, hsl(var(--blood)) 35%, hsl(0 80% 48%) 65%, hsl(0 65% 22%) 100%)",
      text: "text-white",
      muted: "text-white/70",
      accent: "text-[hsl(var(--gold))]",
      dot: "bg-[hsl(var(--gold))]",
      iconBg: "bg-white/15 text-white border border-white/20",
      iconRing: "shadow-[0_0_24px_-2px_rgba(255,255,255,0.35)]",
      sweep: "from-transparent via-white/35 to-transparent",
      shineDirection: "from-transparent via-white/25 to-transparent",
      shadowDefault:
        "0 6px 0 -1px hsl(0 70% 14%), 0 12px 24px -8px hsl(0 80% 30% / 0.65)",
      shadowHover:
        "0 10px 0 -1px hsl(0 70% 14%), 0 22px 40px -10px hsl(0 90% 50% / 0.55), 0 0 32px -4px hsl(0 90% 50% / 0.35)",
      shadowPress:
        "0 1px 0 -1px hsl(0 70% 14%), 0 4px 10px -6px hsl(0 80% 30% / 0.55), inset 0 2px 6px hsl(0 70% 14% / 0.55)",
      ringGlow: "ring-[hsl(0_85%_55%/_0.55)]",
      isLight: false,
    },
    gold: {
      gradient:
        "linear-gradient(135deg, hsl(45 95% 45%) 0%, hsl(var(--gold)) 35%, hsl(48 100% 70%) 65%, hsl(40 90% 40%) 100%)",
      text: "text-black",
      muted: "text-black/60",
      accent: "text-[hsl(var(--blood))]",
      dot: "bg-[hsl(var(--blood))]",
      iconBg: "bg-black/10 text-black border border-black/20",
      iconRing: "shadow-[0_0_24px_-2px_rgba(0,0,0,0.25)]",
      sweep: "from-transparent via-white/60 to-transparent",
      shineDirection: "from-transparent via-white/55 to-transparent",
      shadowDefault:
        "0 6px 0 -1px hsl(38 80% 28%), 0 12px 24px -8px hsl(40 90% 40% / 0.6)",
      shadowHover:
        "0 10px 0 -1px hsl(38 80% 28%), 0 22px 40px -10px hsl(45 100% 55% / 0.6), 0 0 32px -4px hsl(45 100% 55% / 0.4)",
      shadowPress:
        "0 1px 0 -1px hsl(38 80% 28%), 0 4px 10px -6px hsl(40 90% 40% / 0.5), inset 0 2px 6px hsl(38 80% 28% / 0.5)",
      ringGlow: "ring-[hsl(45_100%_60%/_0.6)]",
      isLight: true,
    },
    navy: {
      gradient:
        "linear-gradient(135deg, hsl(220 60% 12%) 0%, hsl(var(--navy)) 35%, hsl(218 70% 28%) 65%, hsl(220 65% 8%) 100%)",
      text: "text-white",
      muted: "text-white/60",
      accent: "text-[hsl(var(--gold))]",
      dot: "bg-[hsl(var(--gold))]",
      iconBg:
        "bg-[hsl(var(--gold))]/15 text-[hsl(var(--gold))] border border-[hsl(var(--gold))]/30",
      iconRing: "shadow-[0_0_24px_-2px_hsl(45_100%_55%/_0.4)]",
      sweep: "from-transparent via-[hsl(var(--gold))]/40 to-transparent",
      shineDirection: "from-transparent via-[hsl(var(--gold))]/30 to-transparent",
      shadowDefault:
        "0 6px 0 -1px hsl(220 70% 4%), 0 12px 24px -8px hsl(220 70% 12% / 0.7)",
      shadowHover:
        "0 10px 0 -1px hsl(220 70% 4%), 0 22px 40px -10px hsl(220 80% 25% / 0.7), 0 0 32px -4px hsl(45 100% 55% / 0.3)",
      shadowPress:
        "0 1px 0 -1px hsl(220 70% 4%), 0 4px 10px -6px hsl(220 70% 12% / 0.6), inset 0 2px 6px hsl(220 70% 4% / 0.55)",
      ringGlow: "ring-[hsl(45_100%_55%/_0.5)]",
      isLight: false,
    },
    bone: {
      gradient:
        "linear-gradient(135deg, hsl(35 35% 86%) 0%, hsl(var(--bone)) 35%, hsl(35 45% 95%) 65%, hsl(35 30% 78%) 100%)",
      text: "text-[hsl(var(--ink))]",
      muted: "text-black/55",
      accent: "text-[hsl(var(--blood))]",
      dot: "bg-[hsl(var(--blood))]",
      iconBg:
        "bg-[hsl(var(--ink))]/10 text-[hsl(var(--ink))] border border-[hsl(var(--ink))]/15",
      iconRing: "shadow-[0_0_24px_-2px_rgba(0,0,0,0.2)]",
      sweep: "from-transparent via-[hsl(var(--ink))]/15 to-transparent",
      shineDirection: "from-transparent via-white/70 to-transparent",
      shadowDefault:
        "0 6px 0 -1px hsl(35 25% 60%), 0 12px 24px -8px hsl(35 30% 55% / 0.5)",
      shadowHover:
        "0 10px 0 -1px hsl(35 25% 60%), 0 22px 40px -10px hsl(35 40% 70% / 0.7), 0 0 32px -4px hsl(0 80% 50% / 0.25)",
      shadowPress:
        "0 1px 0 -1px hsl(35 25% 60%), 0 4px 10px -6px hsl(35 30% 55% / 0.45), inset 0 2px 6px hsl(35 25% 50% / 0.4)",
      ringGlow: "ring-[hsl(0_80%_55%/_0.4)]",
      isLight: true,
    },
  };
  const p = palette[tone];

  return (
    <motion.div
      initial={{ y: 14 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.55, delay: 0.06 * index + 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      <Link
        href={href}
        aria-label={`${label} — ${caption}. ${metricLabel} ${metric}${metricSuffix}.`}
        className={`${p.text} animate-tile-gradient rounded-2xl w-full aspect-square p-4 flex flex-col justify-between text-left relative overflow-hidden cursor-pointer block group focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))] focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-1 active:translate-y-1 active:duration-75 [box-shadow:var(--tile-shadow-default)] hover:[box-shadow:var(--tile-shadow-hover)] focus-visible:[box-shadow:var(--tile-shadow-hover)] active:[box-shadow:var(--tile-shadow-press)]`}
        style={
          {
            backgroundImage: p.gradient,
            "--tile-shadow-default": p.shadowDefault,
            "--tile-shadow-hover": p.shadowHover,
            "--tile-shadow-press": p.shadowPress,
          } as React.CSSProperties
        }
      >
        {/* Pulsing tone-matched edge ring — appears on hover/focus */}
        <span
          aria-hidden
          className={`absolute inset-0 rounded-2xl pointer-events-none ring-2 ring-inset ${p.ringGlow} opacity-0 group-hover:animate-tile-edge-glow group-focus-visible:animate-tile-edge-glow`}
        />

        {/* Top inner highlight — gives the "raised button" cap */}
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-px pointer-events-none"
          style={{
            background: p.isLight
              ? "linear-gradient(to right, transparent, rgba(255,255,255,0.85), transparent)"
              : "linear-gradient(to right, transparent, rgba(255,255,255,0.55), transparent)",
          }}
        />
        {/* Bottom inner shadow — sinks the lower edge */}
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(0,0,0,0.35), transparent)",
          }}
        />

        {/* Drifting radial highlight — soft moving "spotlight" */}
        <motion.div
          aria-hidden
          className="absolute -inset-[40%] pointer-events-none"
          style={{
            background: p.isLight
              ? "radial-gradient(circle, rgba(255,255,255,0.55) 0%, transparent 55%)"
              : "radial-gradient(circle, rgba(255,255,255,0.20) 0%, transparent 55%)",
            mixBlendMode: "soft-light",
          }}
          animate={{
            x: ["-12%", "12%", "-12%"],
            y: ["10%", "-10%", "10%"],
          }}
          transition={{
            duration: 9 + index * 1.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Continuous slow shine sweep — runs every ~6s, staggered per tile */}
        <span
          aria-hidden
          className={`absolute inset-y-0 -left-1/4 w-1/2 pointer-events-none bg-gradient-to-r ${p.shineDirection} animate-tile-shine-loop`}
          style={{ animationDelay: `${index * 1.5}s` }}
        />

        {/* Hover-only stronger sweep on top */}
        <span
          aria-hidden
          className={`absolute inset-y-0 -left-1/3 w-1/2 pointer-events-none bg-gradient-to-r ${p.sweep} opacity-0 group-hover:opacity-100 group-hover:animate-tile-sweep`}
          style={{ transform: "skewX(-20deg)" }}
        />

        {/* Top row: icon (with ambient ring glow) + status pill */}
        <div className="relative flex items-start justify-between">
          <motion.div
            className={`${p.iconBg} ${p.iconRing} w-11 h-11 flex items-center justify-center [&>svg]:w-5 [&>svg]:h-5 backdrop-blur-sm transition-transform group-hover:rotate-[-3deg]`}
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 3.2 + index * 0.4, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.1 }}
          >
            {icon}
          </motion.div>
          <div className={`flex items-center gap-1.5 ${p.muted} bg-black/15 backdrop-blur-sm px-2 py-1`}>
            <motion.span
              className={`inline-block w-1.5 h-1.5 rounded-full ${p.dot}`}
              animate={{ opacity: [1, 0.25, 1], scale: [1, 1.4, 1] }}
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
              initial={{ y: 6 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={`font-mono text-3xl tabular-nums font-bold leading-none ${p.accent} drop-shadow-sm`}
            >
              {metric}
              <span className="text-base font-medium">{metricSuffix}</span>
            </motion.p>
            <p className={`text-[9px] uppercase tracking-[0.18em] mt-1 font-bold ${p.muted}`}>
              {metricLabel}
            </p>
          </div>
        </div>

        {/* Bottom: label + caption + arrow chip */}
        <div className="relative flex items-end justify-between gap-2">
          <div>
            <p className="font-serif text-xl leading-none mb-1">{label}</p>
            <p className={`text-[9px] uppercase tracking-[0.18em] font-bold ${p.muted}`}>
              {caption}
            </p>
          </div>
          <span
            className={`w-7 h-7 flex items-center justify-center ${p.iconBg} transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
          >
            <ArrowUpRight className={`w-3.5 h-3.5 ${p.accent}`} strokeWidth={2.75} />
          </span>
        </div>

      </Link>
    </motion.div>
  );
}

/* ============================================================
   OFFERS & REWARDS — patron engagement module
   - Tier progress (gold → platinum)
   - Flash offer with live countdown
   - Daily streak tracker (7-day)
   - Tap-to-reveal mystery box
   - Compact offer chips (bounce-back / birthday / referral)
   ============================================================ */

type MysteryReward = { label: string; caption: string; icon: typeof Gift };

const MYSTERY_REWARDS: MysteryReward[] = [
  { label: "+500 PTS", caption: "Bonus rewards points", icon: Sparkles },
  { label: "FREE COFFEE", caption: "On the house at CJ's", icon: Coffee },
  { label: "2× MULTIPLIER", caption: "Active for 24 hours", icon: Flame },
  { label: "$15 PLAY", caption: "Bonus play credit", icon: Crown },
  { label: "VIP DRINK", caption: "Top-shelf · your choice", icon: Trophy },
];

function OffersRewards() {
  return (
    <div>
      <SectionHeader
        number="02"
        label="Offers & Rewards."
        rightLink={{ href: "/rewards", label: "View all" }}
      />
      <div className="space-y-3">
        <TierProgressCard />
        <FlashOfferCard />
        <div className="grid grid-cols-2 gap-3">
          <DailyStreakCard />
          <MysteryBoxCard />
        </div>
        <OfferChipsList />
        <p className="text-[9px] uppercase tracking-[0.16em] text-muted-foreground/60 leading-relaxed pt-1">
          Must be eligible · Subject to house rules · No cash value · Restrictions may apply
        </p>
      </div>
    </div>
  );
}

function TierProgressCard() {
  const current = 2840;
  const goal = 5000;
  const pct = Math.round((current / goal) * 100);
  return (
    <Link href="/rewards" className="block group">
      <article className="bg-[hsl(var(--navy))] text-white relative overflow-hidden cursor-pointer">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, hsl(var(--gold)) 0 1px, transparent 1px 18px)",
          }}
        />
        <div className="relative p-5">
          <div className="flex items-start justify-between mb-4 gap-3">
            <div className="flex items-center gap-3 text-white/90 min-w-0">
              <div className="bg-[hsl(var(--gold))] text-black w-9 h-9 flex items-center justify-center shrink-0">
                <Crown className="w-4 h-4" strokeWidth={2.5} />
              </div>
              <p className="eyebrow truncate">Your Tier · Gold Member</p>
            </div>
            <ArrowUpRight
              className="w-5 h-5 text-white/60 group-hover:text-[hsl(var(--gold))] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all shrink-0"
              strokeWidth={2.5}
            />
          </div>

          <h4 className="font-serif text-3xl leading-[0.95] mb-4">
            {(goal - current).toLocaleString()} pts to{" "}
            <em className="italic font-normal text-[hsl(var(--gold))]">Platinum.</em>
          </h4>

          <div className="mb-4">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-mono text-xs tabular-nums text-white/85">
                {current.toLocaleString()}
              </span>
              <span className="font-mono text-xs tabular-nums text-white/40">
                {goal.toLocaleString()}
              </span>
            </div>
            <div className="h-1.5 bg-white/10 overflow-hidden rounded-full">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1.2, ease: "easeOut", delay: 0.15 }}
                className="h-full bg-gradient-to-r from-[hsl(var(--gold))] to-[hsl(45_100%_70%)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/15">
            <Stat label="Current" value="2,840" />
            <Stat label="Multiplier" value="1.5×" />
            <Stat label="Streak" value="5d" />
          </div>
        </div>
      </article>
    </Link>
  );
}

function useCountdown(targetMs: number) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, targetMs - now);
  return {
    h: Math.floor(diff / 3_600_000),
    m: Math.floor((diff % 3_600_000) / 60_000),
    s: Math.floor((diff % 60_000) / 1000),
  };
}

function FlashOfferCard() {
  const [target] = useState(() => Date.now() + 2 * 3_600_000 + 47 * 60_000);
  const { h, m, s } = useCountdown(target);
  const [activated, setActivated] = useState(false);
  return (
    <article className="bg-[hsl(var(--blood))] text-white relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, hsl(var(--gold)) 0 1px, transparent 1px 18px)",
        }}
      />
      <div className="relative p-5">
        <div className="flex items-start justify-between mb-3 gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Flame className="w-4 h-4 text-[hsl(var(--gold))] shrink-0" strokeWidth={2.5} />
            <p className="eyebrow truncate">Tonight Only · Flash</p>
          </div>
          <span className="bg-[hsl(var(--gold))] text-black text-[10px] font-bold uppercase tracking-[0.16em] px-2 py-0.5 shrink-0">
            Featured
          </span>
        </div>

        <h4 className="font-serif text-3xl leading-[0.95] mb-4">
          Double points{" "}
          <em className="italic font-normal text-[hsl(var(--gold))]">on every hand.</em>
        </h4>
        <p className="text-sm text-white/85 leading-relaxed mb-5">
          Earn 2× rewards on cash games &amp; tournament entries. Activate from your seat and
          stack the bonus tonight.
        </p>

        <div className="flex items-center justify-between gap-3 mb-5">
          <p className="eyebrow text-white/70">Ends In</p>
          <div className="flex items-center gap-1 font-mono tabular-nums">
            <CountdownCell value={h} label="H" />
            <span className="text-white/40">:</span>
            <CountdownCell value={m} label="M" />
            <span className="text-white/40">:</span>
            <CountdownCell value={s} label="S" />
          </div>
        </div>

        <button
          onClick={() => setActivated(true)}
          disabled={activated}
          className="w-full bg-black text-[hsl(var(--gold))] py-3.5 px-5 font-bold uppercase tracking-[0.16em] text-xs flex items-center justify-between hover:bg-black/85 active:scale-[0.99] transition-all group disabled:opacity-70 disabled:cursor-default"
        >
          <span className="flex items-center gap-2">
            {activated && <Check className="w-4 h-4" strokeWidth={3} />}
            {activated ? "Activated · Good Luck" : "Activate Flash Offer"}
          </span>
          {!activated && (
            <ArrowUpRight
              className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2.5}
            />
          )}
        </button>

        <Link href="/rewards">
          <p className="text-[10px] uppercase tracking-[0.16em] text-white/55 hover:text-white mt-3 cursor-pointer transition-colors">
            Terms apply →
          </p>
        </Link>
      </div>
    </article>
  );
}

function CountdownCell({ value, label }: { value: number; label: string }) {
  return (
    <span className="bg-black/40 px-2 py-1 rounded text-white text-base min-w-[2.25rem] inline-flex flex-col items-center leading-none">
      <span>{String(value).padStart(2, "0")}</span>
      <span className="text-[8px] text-white/50 mt-0.5 tracking-wider">{label}</span>
    </span>
  );
}

function DailyStreakCard() {
  const STREAK = 5;
  const TOTAL = 7;
  return (
    <Link href="/rewards" className="block group h-full">
      <article className="bg-card border border-border/60 hover:border-[hsl(var(--gold))]/50 p-4 h-full flex flex-col transition-colors cursor-pointer">
        <div className="flex items-center justify-between mb-2">
          <p className="eyebrow text-muted-foreground">Daily Streak</p>
          <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-[hsl(var(--gold))] transition-colors" />
        </div>

        <div className="flex items-baseline gap-1.5 mb-3">
          <span className="font-serif text-4xl text-white leading-none">{STREAK}</span>
          <span className="font-mono text-xs text-muted-foreground">/ {TOTAL} days</span>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-3">
          {Array.from({ length: TOTAL }).map((_, i) => {
            const done = i < STREAK;
            const today = i === STREAK;
            return (
              <div
                key={i}
                className={`h-6 flex items-center justify-center rounded transition-colors ${
                  done
                    ? "bg-[hsl(var(--gold))] text-black"
                    : today
                      ? "bg-[hsl(var(--gold))]/10 border border-[hsl(var(--gold))]/60 animate-pulse"
                      : "bg-white/[0.04] border border-white/10"
                }`}
                aria-label={done ? `Day ${i + 1} complete` : today ? "Today" : `Day ${i + 1}`}
              >
                {done && <Check className="w-3 h-3" strokeWidth={3} />}
              </div>
            );
          })}
        </div>

        <p className="text-[10px] uppercase tracking-[0.16em] font-bold text-[hsl(var(--gold))] mt-auto">
          {TOTAL - STREAK} {TOTAL - STREAK === 1 ? "day" : "days"} to bonus
        </p>
      </article>
    </Link>
  );
}

function MysteryBoxCard() {
  const [revealed, setRevealed] = useState<number | null>(null);
  const reward = revealed != null ? MYSTERY_REWARDS[revealed] : null;
  const onReveal = () => {
    if (revealed != null) return;
    setRevealed(Math.floor(Math.random() * MYSTERY_REWARDS.length));
  };
  const Icon = reward?.icon ?? Gift;
  return (
    <button
      onClick={onReveal}
      disabled={revealed != null}
      aria-label={revealed != null ? `Mystery reward: ${reward!.label}` : "Open today's mystery box"}
      className="bg-[hsl(var(--ink))] text-white border border-[hsl(var(--gold))]/50 p-4 h-full flex flex-col text-left relative overflow-hidden group disabled:cursor-default"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, hsl(var(--gold)) 0 1px, transparent 1px 14px)",
        }}
      />
      <div className="relative flex items-center justify-between mb-2">
        <p className="eyebrow text-[hsl(var(--gold))]">Mystery Box</p>
        <Sparkles className="w-3.5 h-3.5 text-[hsl(var(--gold))]" />
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {revealed == null ? (
          <motion.div
            key="closed"
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="relative flex-1 flex flex-col items-center justify-center py-2"
          >
            <motion.div
              animate={{ rotate: [-2, 2, -2], y: [0, -2, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="bg-[hsl(var(--gold))] text-black w-12 h-12 flex items-center justify-center rounded mb-2"
            >
              <Gift className="w-6 h-6" strokeWidth={2.25} />
            </motion.div>
            <p className="text-[10px] uppercase tracking-[0.16em] font-bold text-[hsl(var(--gold))] group-hover:underline">
              Tap to reveal
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", damping: 18, stiffness: 220 }}
            className="relative flex-1 flex flex-col items-center justify-center py-2"
          >
            <div className="bg-[hsl(var(--gold))] text-black w-12 h-12 flex items-center justify-center rounded mb-2 shadow-[0_0_20px_-2px_hsl(var(--gold)/0.6)]">
              <Icon className="w-6 h-6" strokeWidth={2.25} />
            </div>
            <p className="font-serif text-base text-[hsl(var(--gold))] leading-none text-center">
              {reward!.label}
            </p>
            <p className="text-[10px] text-white/60 mt-1 text-center leading-tight">
              {reward!.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}

function OfferChipsList() {
  const offers = [
    {
      href: "/rewards",
      icon: Clock,
      eyebrow: "Bounce Back · 36h left",
      title: "Come back tonight, get $25 bonus play.",
      accent: "border-[hsl(var(--blood))]",
    },
    {
      href: "/rewards",
      icon: Cake,
      eyebrow: "Birthday Month · You",
      title: "Unlock a personalized birthday reward.",
      accent: "border-[hsl(var(--gold))]",
    },
    {
      href: "/rewards",
      icon: UserPlus,
      eyebrow: "Refer a Friend · Earn $50",
      title: "Both of you get rewarded after check-in.",
      accent: "border-[hsl(var(--navy))]",
    },
  ];
  return (
    <div className="space-y-2">
      {offers.map((o, i) => (
        <Link key={i} href={o.href}>
          <div
            className={`bg-card border-l-4 ${o.accent} px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[hsl(var(--navy))]/40 transition-colors group cursor-pointer`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="bg-white/[0.05] w-9 h-9 flex items-center justify-center text-[hsl(var(--gold))] shrink-0 rounded">
                <o.icon className="w-4 h-4" strokeWidth={2.25} />
              </div>
              <div className="min-w-0">
                <p className="eyebrow text-muted-foreground mb-0.5 truncate">{o.eyebrow}</p>
                <p className="text-sm text-white truncate">{o.title}</p>
              </div>
            </div>
            <ArrowUpRight
              className="w-4 h-4 text-muted-foreground group-hover:text-[hsl(var(--gold))] transition-colors shrink-0"
              strokeWidth={2.5}
            />
          </div>
        </Link>
      ))}
    </div>
  );
}
