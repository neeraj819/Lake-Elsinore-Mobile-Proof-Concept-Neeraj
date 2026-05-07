import { Link } from "wouter";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, animate } from "framer-motion";
import {
  ArrowUpRight,
  Gift,
  Crown,
  Trophy,
  Sparkles,
  Flame,
  Clock,
  Check,
  Cake,
  UserPlus,
  Coffee,
} from "lucide-react";

/* ============================================================
   OFFERS & REWARDS — patron engagement module
   - Tier progress (gold → platinum)         [optional via showTier]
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

export type OffersRewardsProps = {
  /** Show the section title row at the top. Default true. */
  showHeader?: boolean;
  sectionNumber?: string;
  sectionLabel?: string;
  /** Top-right link in the header. Pass null to hide. */
  rightLink?: { href: string; label: string } | null;
  /** Show the Gold→Platinum tier progress card. Default true. */
  showTier?: boolean;
};

export function OffersRewards({
  showHeader = true,
  sectionNumber = "02",
  sectionLabel = "Offers & Rewards.",
  rightLink = { href: "/rewards", label: "View all" },
  showTier = true,
}: OffersRewardsProps) {
  return (
    <div>
      {showHeader && (
        <div className="flex items-end justify-between mb-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[hsl(var(--gold))] tabular-nums">
              {sectionNumber}
            </span>
            <div className="rule-gold h-[2px] w-6 mb-1" />
            <h3 className="font-serif text-2xl text-white tracking-tight">{sectionLabel}</h3>
          </div>
          {rightLink && (
            <Link href={rightLink.href}>
              <span className="eyebrow text-muted-foreground hover:text-white transition-colors cursor-pointer">
                {rightLink.label}
              </span>
            </Link>
          )}
        </div>
      )}
      <div className="space-y-3">
        {showTier && <TierProgressCard />}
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

function MiniStat({
  label,
  value,
  delay = 0,
  countTo,
  suffix,
}: {
  label: string;
  value: string;
  delay?: number;
  countTo?: number;
  suffix?: string;
}) {
  // If countTo is provided, animate the number up; otherwise show the static value.
  const [display, setDisplay] = useState<string>(() =>
    countTo != null ? "0" : value,
  );
  useEffect(() => {
    if (countTo == null) return;
    const controls = animate(0, countTo, {
      duration: 1.2,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest).toLocaleString()),
      onComplete: () => setDisplay(countTo.toLocaleString()),
    });
    return () => controls.stop();
  }, [countTo, delay]);

  return (
    <motion.div
      initial={{ y: 8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <p className="eyebrow text-white/50 mb-1">{label}</p>
      <p className="font-serif text-xl text-white tabular-nums">
        {display}
        {suffix && <span className="text-[hsl(var(--gold))]">{suffix}</span>}
      </p>
    </motion.div>
  );
}

function TierProgressCard() {
  const current = 2840;
  const goal = 5000;
  const pct = Math.round((current / goal) * 100);

  // Count up the leading "pts to Platinum" headline number too.
  const remaining = goal - current;
  const [headlineRemaining, setHeadlineRemaining] = useState(remaining);
  useEffect(() => {
    const controls = animate(remaining + 600, remaining, {
      duration: 1.4,
      delay: 0.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setHeadlineRemaining(Math.round(latest)),
      onComplete: () => setHeadlineRemaining(remaining),
    });
    return () => controls.stop();
  }, [remaining]);

  return (
    <Link href="/rewards" className="block group">
      <motion.article
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -2 }}
        className="bg-[hsl(var(--navy))] text-white relative overflow-hidden cursor-pointer isolate"
      >
        {/* Drifting diagonal pattern */}
        <motion.div
          aria-hidden
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, hsl(var(--gold)) 0 1px, transparent 1px 18px)",
          }}
          animate={{ backgroundPositionX: ["0px", "26px"] }}
          transition={{ duration: 7, ease: "linear", repeat: Infinity }}
        />

        {/* Roving radial gold glow */}
        <motion.div
          aria-hidden
          className="absolute -top-1/4 -left-1/4 w-[150%] h-[180%] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, hsl(var(--gold) / 0.18) 0%, transparent 55%)",
          }}
          animate={{ x: ["-8%", "10%", "-8%"], y: ["-4%", "6%", "-4%"] }}
          transition={{ duration: 10, ease: "easeInOut", repeat: Infinity }}
        />

        {/* Slow shimmer sweep across the whole card */}
        <motion.div
          aria-hidden
          className="absolute inset-y-0 -left-1/3 w-1/3 pointer-events-none mix-blend-overlay"
          style={{
            background:
              "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.35), transparent)",
            transform: "skewX(-18deg)",
          }}
          animate={{ x: ["0%", "500%"] }}
          transition={{ duration: 3.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 3.5 }}
        />

        {/* Edge glow on hover */}
        <span
          aria-hidden
          className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-[hsl(var(--gold))]/0 group-hover:ring-[hsl(var(--gold))]/60 transition-[box-shadow,ring-color] duration-300 group-hover:[box-shadow:inset_0_0_30px_hsl(var(--gold)/0.15)]"
        />

        <div className="relative p-5">
          <div className="flex items-start justify-between mb-4 gap-3">
            <div className="flex items-center gap-3 text-white/90 min-w-0">
              {/* Crown badge — gentle bob + scale + golden halo */}
              <motion.div
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="relative bg-[hsl(var(--gold))] text-black w-9 h-9 flex items-center justify-center shrink-0"
              >
                {/* Halo ring */}
                <motion.span
                  aria-hidden
                  className="absolute inset-0 pointer-events-none"
                  animate={{
                    boxShadow: [
                      "0 0 0px 0px hsl(var(--gold) / 0)",
                      "0 0 14px 2px hsl(var(--gold) / 0.7)",
                      "0 0 0px 0px hsl(var(--gold) / 0)",
                    ],
                  }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  animate={{ rotate: [-3, 3, -3], scale: [1, 1.06, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Crown className="w-4 h-4" strokeWidth={2.5} />
                </motion.div>
              </motion.div>
              <p className="eyebrow truncate">Your Tier · Gold Member</p>
            </div>
            <ArrowUpRight
              className="w-5 h-5 text-white/60 group-hover:text-[hsl(var(--gold))] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all shrink-0"
              strokeWidth={2.5}
            />
          </div>

          <h4 className="font-serif text-3xl leading-[0.95] mb-4 tabular-nums">
            {headlineRemaining.toLocaleString()} pts to{" "}
            <motion.em
              className="italic font-normal bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, hsl(var(--gold)) 0%, hsl(45 100% 88%) 50%, hsl(var(--gold)) 100%)",
                backgroundSize: "200% 100%",
              }}
              animate={{ backgroundPositionX: ["0%", "-200%"] }}
              transition={{ duration: 4, ease: "linear", repeat: Infinity }}
            >
              Platinum.
            </motion.em>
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
            {/* Progress track */}
            <div className="relative h-1.5 bg-white/10 overflow-hidden rounded-full">
              {/* Filled portion */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-[hsl(var(--gold))] to-[hsl(45_100%_70%)] rounded-full"
              />
              {/* Inner shimmer travelling across the filled portion */}
              <motion.div
                aria-hidden
                className="absolute inset-y-0 left-0 rounded-full overflow-hidden pointer-events-none"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              >
                <motion.span
                  className="absolute inset-y-0 w-1/3"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)",
                  }}
                  animate={{ x: ["-100%", "300%"] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
                />
              </motion.div>
              {/* Glowing pulse dot at the tip */}
              <motion.span
                aria-hidden
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[hsl(var(--gold))]"
                style={{ boxShadow: "0 0 10px hsl(var(--gold) / 0.9)" }}
                initial={{ left: "0%", opacity: 0 }}
                animate={{ left: `${pct}%`, opacity: 1 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              >
                <motion.span
                  className="absolute inset-0 rounded-full bg-[hsl(var(--gold))]"
                  animate={{ scale: [1, 2.2], opacity: [0.7, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                />
              </motion.span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/15">
            <MiniStat label="Current" value="2,840" countTo={2840} delay={0.4} />
            <MiniStat label="Multiplier" value="1.5×" delay={0.5} />
            <MiniStat label="Streak" value="5d" countTo={5} suffix="d" delay={0.6} />
          </div>
        </div>
      </motion.article>
    </Link>
  );
}

function useCountdown(targetMs: number) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const total = Math.max(0, targetMs - now);
  return {
    h: Math.floor(total / 3_600_000),
    m: Math.floor((total % 3_600_000) / 60_000),
    s: Math.floor((total % 60_000) / 1000),
    total,
  };
}

function FlashOfferCard() {
  const [target] = useState(() => Date.now() + 2 * 3_600_000 + 47 * 60_000);
  const { h, m, s, total } = useCountdown(target);
  const [activated, setActivated] = useState(false);
  const [burstId, setBurstId] = useState(0);
  const urgent = total > 0 && total < 60 * 60 * 1000;

  return (
    <article className="bg-[hsl(var(--blood))] text-white relative overflow-hidden isolate">
      {/* Drifting diagonal pattern */}
      <motion.div
        aria-hidden
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, hsl(var(--gold)) 0 1px, transparent 1px 18px)",
        }}
        animate={{ backgroundPositionX: ["0px", "26px"] }}
        transition={{ duration: 6, ease: "linear", repeat: Infinity }}
      />

      {/* Roving radial gold glow */}
      <motion.div
        aria-hidden
        className="absolute -top-1/4 -left-1/4 w-[150%] h-[200%] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, hsl(var(--gold) / 0.22) 0%, transparent 55%)",
        }}
        animate={{ x: ["-6%", "12%", "-6%"], y: ["-4%", "6%", "-4%"] }}
        transition={{ duration: 9, ease: "easeInOut", repeat: Infinity }}
      />

      {/* Diagonal shimmer sweep */}
      <motion.div
        aria-hidden
        className="absolute inset-0 pointer-events-none mix-blend-overlay"
        style={{
          background:
            "linear-gradient(110deg, transparent 35%, hsl(var(--gold) / 0.45) 50%, transparent 65%)",
          backgroundSize: "250% 100%",
        }}
        animate={{ backgroundPositionX: ["-150%", "150%"] }}
        transition={{ duration: 3.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 2 }}
      />

      {/* Floating embers */}
      <Embers />

      {/* Animated edge pulse */}
      <motion.div
        aria-hidden
        className="absolute inset-0 pointer-events-none border-2 border-[hsl(var(--gold))]"
        animate={{ opacity: [0, 0.55, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative p-5 z-10">
        <div className="flex items-start justify-between mb-3 gap-3">
          <div className="flex items-center gap-2 min-w-0">
            {/* Live ping indicator */}
            <span className="relative flex w-2 h-2 shrink-0">
              <span className="animate-ping absolute inline-flex w-2 h-2 bg-[hsl(var(--gold))] rounded-full opacity-75" />
              <span className="relative inline-flex w-2 h-2 bg-[hsl(var(--gold))] rounded-full" />
            </span>
            {/* Flickering flame */}
            <motion.span
              className="inline-flex shrink-0"
              animate={{
                scale: [1, 1.18, 0.94, 1.12, 1],
                rotate: [0, -6, 5, -3, 0],
              }}
              transition={{ duration: 1.6, ease: "easeInOut", repeat: Infinity }}
              style={{ filter: "drop-shadow(0 0 6px hsl(45 100% 60% / 0.8))" }}
            >
              <Flame className="w-4 h-4 text-[hsl(var(--gold))]" strokeWidth={2.5} />
            </motion.span>
            <p className="eyebrow truncate">Tonight Only · Flash</p>
          </div>
          {/* Pulsing FEATURED pill */}
          <motion.span
            className="relative bg-[hsl(var(--gold))] text-black text-[10px] font-bold uppercase tracking-[0.16em] px-2 py-0.5 shrink-0"
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(255, 196, 0, 0.7)",
                "0 0 0 8px rgba(255, 196, 0, 0)",
              ],
            }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
          >
            Featured
          </motion.span>
        </div>

        <h4 className="font-serif text-3xl leading-[0.95] mb-4">
          Double points{" "}
          <motion.em
            className="italic font-normal bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, hsl(var(--gold)) 0%, hsl(45 100% 88%) 50%, hsl(var(--gold)) 100%)",
              backgroundSize: "200% 100%",
            }}
            animate={{ backgroundPositionX: ["0%", "-200%"] }}
            transition={{ duration: 3.5, ease: "linear", repeat: Infinity }}
          >
            on every hand.
          </motion.em>
        </h4>
        <p className="text-sm text-white/85 leading-relaxed mb-5">
          Earn 2× rewards on cash games &amp; tournament entries. Activate from your seat and
          stack the bonus tonight.
        </p>

        {/* Countdown row with flip-digit cells */}
        <div className="flex items-center justify-between gap-3 mb-5">
          <p className="eyebrow text-white/70 flex items-center gap-1.5">
            <Clock
              className={`w-3 h-3 ${urgent ? "text-[hsl(var(--gold))] animate-pulse" : ""}`}
              strokeWidth={2.5}
            />
            Ends In
          </p>
          <div className="flex items-center gap-1 font-mono tabular-nums">
            <FlipCell value={h} label="H" />
            <span className="text-white/40 mx-0.5">:</span>
            <FlipCell value={m} label="M" />
            <span className="text-white/40 mx-0.5">:</span>
            <FlipCell value={s} label="S" tick />
          </div>
        </div>

        {/* Activate button — shimmer sweep + confetti burst on tap */}
        <button
          onClick={() => {
            if (activated) return;
            setActivated(true);
            setBurstId((b) => b + 1);
          }}
          disabled={activated}
          className="relative w-full bg-black text-[hsl(var(--gold))] py-3.5 px-5 font-bold uppercase tracking-[0.16em] text-xs flex items-center justify-between hover:bg-black/90 active:scale-[0.99] transition-all group disabled:opacity-95 disabled:cursor-default overflow-hidden"
        >
          {!activated && (
            <motion.span
              aria-hidden
              className="absolute inset-y-0 w-1/3 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.35), transparent)",
              }}
              initial={{ x: "-150%" }}
              animate={{ x: "350%" }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear", repeatDelay: 1.2 }}
            />
          )}
          <span className="relative flex items-center gap-2">
            {activated && (
              <motion.span
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", damping: 12, stiffness: 240 }}
              >
                <Check className="w-4 h-4" strokeWidth={3} />
              </motion.span>
            )}
            {activated ? "Activated · Good Luck" : "Activate Flash Offer"}
          </span>
          {activated ? (
            <motion.span
              animate={{ rotate: [0, 15, -10, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <Sparkles className="w-5 h-5" strokeWidth={2.5} />
            </motion.span>
          ) : (
            <ArrowUpRight
              className="relative w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2.5}
            />
          )}
          <AnimatePresence>{burstId > 0 && <ConfettiBurst key={burstId} />}</AnimatePresence>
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

function FlipCell({
  value,
  label,
  tick,
}: {
  value: number;
  label: string;
  tick?: boolean;
}) {
  const padded = String(value).padStart(2, "0");
  return (
    <motion.span
      className="bg-black/45 px-2 py-1 rounded text-white text-base min-w-[2.4rem] inline-flex flex-col items-center leading-none relative border border-[hsl(var(--gold))]/25 overflow-hidden"
      animate={tick ? { scale: [1, 1.06, 1] } : undefined}
      transition={tick ? { duration: 1, ease: "easeOut", repeat: Infinity } : undefined}
    >
      <span className="relative h-[1em] w-full flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={padded}
            initial={{ y: "-110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "110%", opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {padded}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="text-[8px] text-white/50 mt-0.5 tracking-wider relative">{label}</span>
    </motion.span>
  );
}

function Embers() {
  const [seeds] = useState(() =>
    Array.from({ length: 8 }, (_, i) => ({
      key: i,
      left: 6 + Math.random() * 88,
      delay: Math.random() * 4,
      duration: 3.5 + Math.random() * 2.5,
      drift: (Math.random() - 0.5) * 28,
      size: 2 + Math.random() * 2,
    })),
  );
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
      {seeds.map((p) => (
        <motion.span
          key={p.key}
          className="absolute rounded-full bg-[hsl(var(--gold))]"
          style={{
            left: `${p.left}%`,
            bottom: -6,
            width: p.size,
            height: p.size,
            filter: "blur(0.5px)",
            boxShadow: "0 0 6px hsl(var(--gold) / 0.75)",
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -220, x: p.drift, opacity: [0, 0.9, 0] }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeOut",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
}

function ConfettiBurst() {
  const pieces = Array.from({ length: 14 }, (_, i) => i);
  return (
    <span
      aria-hidden
      className="absolute inset-0 pointer-events-none flex items-center justify-center"
    >
      {pieces.map((i) => {
        const angle = (i / pieces.length) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 50 + Math.random() * 35;
        return (
          <motion.span
            key={i}
            className="absolute w-1.5 h-1.5 bg-[hsl(var(--gold))] rounded-sm"
            initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
            animate={{
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist,
              opacity: 0,
              scale: 0.4,
              rotate: 220,
            }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
        );
      })}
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
      aria-label={
        revealed != null ? `Mystery reward: ${reward!.label}` : "Open today's mystery box"
      }
      className="bg-[hsl(var(--ink))] text-white border border-[hsl(var(--gold))]/50 p-4 h-full flex flex-col text-left relative overflow-hidden group disabled:cursor-default active:scale-[0.98] transition-transform"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, hsl(var(--gold)) 0 1px, transparent 1px 14px)",
        }}
      />
      {/* Pulsing gold edge glow — only while unopened */}
      {revealed == null && (
        <motion.div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          animate={{
            boxShadow: [
              "inset 0 0 0px 0px hsl(var(--gold) / 0)",
              "inset 0 0 24px 2px hsl(var(--gold) / 0.45)",
              "inset 0 0 0px 0px hsl(var(--gold) / 0)",
            ],
          }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      {/* Sweeping gold shimmer across the box every ~3.5s */}
      {revealed == null && (
        <motion.div
          aria-hidden
          className="absolute inset-y-0 -left-1/2 w-1/2 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.35), transparent)",
            transform: "skewX(-20deg)",
          }}
          animate={{ x: ["0%", "400%"] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
        />
      )}
      <div className="relative flex items-center justify-between mb-2">
        <p className="eyebrow text-[hsl(var(--gold))]">Mystery Box</p>
        <motion.div
          animate={
            revealed == null
              ? { rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }
              : { rotate: 0, scale: 1 }
          }
          transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.6, ease: "easeInOut" }}
        >
          <Sparkles className="w-3.5 h-3.5 text-[hsl(var(--gold))]" />
        </motion.div>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {revealed == null ? (
          <motion.div
            key="closed"
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="relative flex-1 flex flex-col items-center justify-center py-2"
          >
            {/* Drifting sparkle particles emanating from the gift */}
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={`spark-${i}`}
                aria-hidden
                className="absolute w-1 h-1 rounded-full bg-[hsl(var(--gold))] pointer-events-none"
                style={{ left: `${30 + i * 12}%`, top: "55%" }}
                animate={{
                  y: [0, -28, -40],
                  opacity: [0, 0.9, 0],
                  scale: [0.4, 1, 0.4],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeOut",
                }}
              />
            ))}
            {/* Expanding tap-ripple ring around the gift icon */}
            <span aria-hidden className="absolute inset-0 flex items-center justify-center pointer-events-none -mt-3">
              {[0, 1].map((i) => (
                <motion.span
                  key={`ring-${i}`}
                  className="absolute w-12 h-12 rounded border border-[hsl(var(--gold))]"
                  animate={{ scale: [1, 1.8], opacity: [0.65, 0] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    delay: i * 0.9,
                    ease: "easeOut",
                  }}
                />
              ))}
            </span>
            <motion.div
              animate={{
                rotate: [-3, 3, -8, 8, -3, 3, 0, 0, 0, 0],
                y: [0, -2, -4, -2, 0, 0, 0, 0, 0, 0],
                scale: [1, 1, 1.05, 1, 1, 1, 1, 1, 1, 1],
              }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
              className="relative bg-[hsl(var(--gold))] text-black w-12 h-12 flex items-center justify-center rounded mb-2 shadow-[0_0_18px_-2px_hsl(var(--gold)/0.7)]"
            >
              <Gift className="w-6 h-6" strokeWidth={2.25} />
            </motion.div>
            <motion.p
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="text-[10px] uppercase tracking-[0.16em] font-bold text-[hsl(var(--gold))] group-hover:underline"
            >
              Tap to reveal
            </motion.p>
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
