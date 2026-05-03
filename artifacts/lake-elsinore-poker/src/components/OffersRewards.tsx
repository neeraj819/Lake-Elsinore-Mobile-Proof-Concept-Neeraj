import { Link } from "wouter";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="eyebrow text-white/50 mb-1">{label}</p>
      <p className="font-serif text-xl text-white">{value}</p>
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
            <MiniStat label="Current" value="2,840" />
            <MiniStat label="Multiplier" value="1.5×" />
            <MiniStat label="Streak" value="5d" />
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
      aria-label={
        revealed != null ? `Mystery reward: ${reward!.label}` : "Open today's mystery box"
      }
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
