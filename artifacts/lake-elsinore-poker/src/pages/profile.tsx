import { Settings, ShieldAlert, LogOut, ChevronRight, ArrowUpRight, Cake, Gift, Sparkles, PartyPopper, Wine, Utensils, Clock, Bell, Hourglass, Pause, Phone, Plus, Minus, Check, X, BellOff, Coffee, Lock, Smartphone, Mail, MessageSquare } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import logoUrl from "@/assets/lake-elsinore-logo.png";

export default function Profile() {
  const [limitsOpen, setLimitsOpen] = useState(false);
  const [breakUntil, setBreakUntil] = useState<number | null>(null);
  const [savedToast, setSavedToast] = useState<string | null>(null);

  // Persisted limits state — lifted here so the toast/break can react to changes.
  const [limits, setLimits] = useState({
    spendDaily: 500,           // dollars
    timeDailyMin: 240,         // minutes (4h)
    realityCheckMin: 30,       // 0 = off, else interval in minutes
    notifyPush: true,
    notifySms: false,
    notifyEmail: true,
  });

  // Mock current usage (would come from server in a real app).
  const usedSpend = 215;
  const usedTimeMin = 96;

  // Live session timer — counts up from when the page first mounts.
  const sessionStart = useRef<number>(Date.now() - 96 * 60 * 1000);
  const [sessionMs, setSessionMs] = useState(() => Date.now() - sessionStart.current);
  useEffect(() => {
    const id = setInterval(() => setSessionMs(Date.now() - sessionStart.current), 1000);
    return () => clearInterval(id);
  }, []);

  const showToast = (msg: string) => {
    setSavedToast(msg);
    window.setTimeout(() => setSavedToast(null), 2400);
  };

  const startBreak = (minutes: number) => {
    setBreakUntil(Date.now() + minutes * 60 * 1000);
    setLimitsOpen(false);
    showToast(`Break started · ${minutes} min`);
  };

  return (
    <div className="flex flex-col min-h-full pb-20">
      <div className="px-5 pt-6 pb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="rule-gold h-[2px] w-8" />
          <p className="eyebrow text-[hsl(var(--gold))]">Member</p>
        </div>
        <h2 className="font-serif text-5xl text-white leading-[0.95] tracking-tight">
          James<br /><em className="italic font-normal text-[hsl(var(--gold))]">Bond.</em>
        </h2>
        <p className="text-sm text-muted-foreground mt-3 font-mono">No. 847 291 · Member since 2021</p>
      </div>

      {/* Digital Player Card — bold ink slab */}
      <div className="mx-5 mb-8 relative bg-black border border-[hsl(var(--gold))]/30 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_hsl(var(--gold)/0.18),_transparent_60%)] pointer-events-none" />
        <div className="relative p-6">
          <div className="flex items-start justify-between mb-10">
            <img
              src={logoUrl}
              alt="Lake Elsinore Casino"
              className="h-7 w-auto brightness-0 invert"
            />
            <span className="bg-[hsl(var(--gold))] text-black px-2.5 py-1 text-[10px] font-bold tracking-[0.2em] uppercase">
              Platinum
            </span>
          </div>
          <p className="eyebrow text-white/50 mb-1">Member</p>
          <p className="font-serif text-2xl text-white tracking-wider mb-6">JAMES &nbsp;BOND</p>
          <div className="flex justify-between items-end pt-4 border-t border-white/15">
            <div>
              <p className="eyebrow text-white/50 mb-1">No.</p>
              <p className="text-sm font-mono text-white tracking-wider">847 291</p>
            </div>
            <div className="text-right">
              <p className="eyebrow text-white/50 mb-1">Since</p>
              <p className="text-sm font-mono text-white tracking-wider">2021</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 space-y-8">
        <section>
          <div className="flex items-baseline gap-3 mb-3">
            <span className="font-mono text-xs text-[hsl(var(--gold))]">01</span>
            <div className="rule-gold h-[2px] w-6 mb-1" />
            <h3 className="font-serif text-xl text-white">Account</h3>
          </div>
          <div className="bg-card overflow-hidden">
            <ProfileLink icon={<Settings />} label="Preferences" />
            <ProfileLink icon={<ShieldAlert />} label="Privacy & Security" border={false} />
          </div>
        </section>

        <section>
          <div className="flex items-baseline gap-3 mb-3">
            <span className="font-mono text-xs text-[hsl(var(--gold))]">02</span>
            <div className="rule-gold h-[2px] w-6 mb-1" />
            <h3 className="font-serif text-xl text-white">Responsible Gaming</h3>
          </div>
          <ResponsibleGamingCard
            sessionMs={sessionMs}
            usedSpend={usedSpend}
            usedTimeMin={usedTimeMin}
            limits={limits}
            onOpen={() => setLimitsOpen(true)}
          />
        </section>

        <BirthdaySection />

        <div className="pt-4 pb-2 flex flex-col items-center justify-center text-center text-muted-foreground">
          <div className="bg-[hsl(var(--gold))] text-black px-3 py-1 mb-2 text-xs font-bold tracking-wider">21+</div>
          <p className="text-xs font-medium uppercase tracking-wider">Must be 21 or older to play</p>
          <p className="text-xs mt-1 font-mono">Problem Gambling Helpline · 1-800-GAMBLER</p>
        </div>

        <button className="w-full py-4 text-[hsl(var(--blood))] font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 hover:bg-[hsl(var(--blood))]/10 transition-colors">
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>

      {/* Manage Limits bottom sheet */}
      <AnimatePresence>
        {limitsOpen && (
          <ManageLimitsSheet
            limits={limits}
            usedSpend={usedSpend}
            usedTimeMin={usedTimeMin}
            sessionMs={sessionMs}
            onClose={() => setLimitsOpen(false)}
            onSave={(next) => {
              setLimits(next);
              setLimitsOpen(false);
              showToast("Limits saved");
            }}
            onStartBreak={startBreak}
          />
        )}
      </AnimatePresence>

      {/* Cool-down break lock overlay */}
      <AnimatePresence>
        {breakUntil != null && (
          <BreakLockOverlay
            until={breakUntil}
            onEnd={() => {
              setBreakUntil(null);
              showToast("Break ended · welcome back");
            }}
          />
        )}
      </AnimatePresence>

      {/* Saved toast */}
      <AnimatePresence>
        {savedToast && (
          <motion.div
            key={savedToast}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 z-[55] bg-[hsl(var(--gold))] text-black px-4 py-2.5 font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg"
          >
            <Check className="w-4 h-4" strokeWidth={3} />
            {savedToast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   ResponsibleGamingCard — at-a-glance live stats + entry point.
   Shows session timer, daily spend progress, daily time progress.
   ============================================================ */
function ResponsibleGamingCard({
  sessionMs,
  usedSpend,
  usedTimeMin,
  limits,
  onOpen,
}: {
  sessionMs: number;
  usedSpend: number;
  usedTimeMin: number;
  limits: { spendDaily: number; timeDailyMin: number; realityCheckMin: number };
  onOpen: () => void;
}) {
  const sH = Math.floor(sessionMs / 3600000);
  const sM = Math.floor((sessionMs % 3600000) / 60000);
  const sS = Math.floor((sessionMs % 60000) / 1000);
  const session = `${sH}:${sM.toString().padStart(2, "0")}:${sS.toString().padStart(2, "0")}`;

  const spendPct = Math.min(100, (usedSpend / limits.spendDaily) * 100);
  const timePct = Math.min(100, (usedTimeMin / limits.timeDailyMin) * 100);
  const spendOver = spendPct >= 80;
  const timeOver = timePct >= 80;

  return (
    <div className="bg-[hsl(var(--blood))] text-white relative overflow-hidden">
      <div className="absolute top-4 right-4 opacity-15">
        <ShieldAlert className="w-20 h-20" strokeWidth={1.5} />
      </div>
      <div className="relative p-6">
        <p className="eyebrow opacity-80 mb-2">Play Responsibly</p>
        <h4 className="font-serif text-3xl mb-3 leading-tight">Set limits.<br />Take a break.</h4>

        {/* Live session timer */}
        <div className="bg-black/25 backdrop-blur-sm border border-white/15 px-3 py-2.5 mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--gold))]"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            <p className="eyebrow opacity-90">Session</p>
          </div>
          <p className="font-mono text-lg tabular-nums font-bold">{session}</p>
        </div>

        {/* Spend + time progress bars */}
        <div className="space-y-2.5 mb-4">
          <ProgressRow
            icon={<Hourglass className="w-3 h-3" />}
            label="Daily Time"
            current={`${Math.floor(usedTimeMin / 60)}h ${usedTimeMin % 60}m`}
            limitText={`of ${Math.floor(limits.timeDailyMin / 60)}h`}
            pct={timePct}
            warn={timeOver}
          />
          <ProgressRow
            icon={<span className="font-mono text-[10px] font-bold">$</span>}
            label="Daily Spend"
            current={`$${usedSpend}`}
            limitText={`of $${limits.spendDaily}`}
            pct={spendPct}
            warn={spendOver}
          />
        </div>

        {/* Reality check status */}
        {limits.realityCheckMin > 0 && (
          <div className="flex items-center gap-2 text-[10px] opacity-85 mb-4 font-mono">
            <Bell className="w-3 h-3" />
            <span>Reality check every {limits.realityCheckMin} min · ON</span>
          </div>
        )}

        <button
          onClick={onOpen}
          className="bg-black text-white px-5 py-3 font-bold text-xs uppercase tracking-wider flex items-center gap-2 group hover:bg-black/80 transition-colors"
        >
          <span>Manage Limits</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

function ProgressRow({
  icon,
  label,
  current,
  limitText,
  pct,
  warn,
}: {
  icon: React.ReactNode;
  label: string;
  current: string;
  limitText: string;
  pct: number;
  warn: boolean;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1 text-[11px]">
        <div className="flex items-center gap-1.5 opacity-90">
          {icon}
          <span className="uppercase tracking-wider font-bold">{label}</span>
        </div>
        <p className="font-mono tabular-nums">
          <span className={warn ? "text-[hsl(var(--gold))] font-bold" : ""}>{current}</span>
          <span className="opacity-60"> {limitText}</span>
        </p>
      </div>
      <div className="h-1.5 bg-black/30 overflow-hidden">
        <motion.div
          className={`h-full ${warn ? "bg-[hsl(var(--gold))]" : "bg-white/85"}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

/* ============================================================
   ManageLimitsSheet — bottom sheet with full control surface.
   ============================================================ */
type LimitsState = {
  spendDaily: number;
  timeDailyMin: number;
  realityCheckMin: number;
  notifyPush: boolean;
  notifySms: boolean;
  notifyEmail: boolean;
};

function ManageLimitsSheet({
  limits,
  usedSpend,
  usedTimeMin,
  sessionMs,
  onClose,
  onSave,
  onStartBreak,
}: {
  limits: LimitsState;
  usedSpend: number;
  usedTimeMin: number;
  sessionMs: number;
  onClose: () => void;
  onSave: (next: LimitsState) => void;
  onStartBreak: (minutes: number) => void;
}) {
  const [draft, setDraft] = useState<LimitsState>(limits);
  const dirty = JSON.stringify(draft) !== JSON.stringify(limits);

  const sH = Math.floor(sessionMs / 3600000);
  const sM = Math.floor((sessionMs % 3600000) / 60000);
  const sessionLabel = `${sH}h ${sM}m`;

  const realityOptions = [0, 15, 30, 60, 90];

  return (
    <motion.div
      className="absolute inset-0 z-[60] flex items-end justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/85 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      {/* Sheet */}
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Manage responsible gaming limits"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 260 }}
        className="relative w-full bg-background border-t border-[hsl(var(--gold))]/30 max-h-[88%] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-start justify-between px-5 pt-5 pb-3 border-b border-border/50">
          <div>
            <p className="eyebrow text-[hsl(var(--gold))] mb-1">Responsible Gaming</p>
            <h3 className="font-serif text-2xl text-white leading-tight">
              Manage <em className="italic font-normal text-[hsl(var(--gold))]">Limits.</em>
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-muted-foreground hover:text-white p-1 -mr-1 -mt-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6 hide-scrollbar">
          {/* Session block */}
          <div className="bg-card border border-border/60 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[hsl(var(--gold))]" />
                <p className="eyebrow text-white">Current Session</p>
              </div>
              <p className="font-mono text-sm text-white tabular-nums font-bold">{sessionLabel}</p>
            </div>
            <p className="text-[11px] text-muted-foreground mb-3 leading-relaxed">
              Lock the app for a cool-down break. Notifications resume after.
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[15, 30, 60].map((m) => (
                <button
                  key={m}
                  onClick={() => onStartBreak(m)}
                  className="border border-[hsl(var(--gold))]/50 text-[hsl(var(--gold))] py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-[hsl(var(--gold))] hover:text-black transition-colors flex items-center justify-center gap-1.5"
                >
                  <Coffee className="w-3.5 h-3.5" />
                  {m}m
                </button>
              ))}
            </div>
          </div>

          {/* Daily Spend Limit */}
          <Stepper
            icon={<span className="font-mono text-sm font-bold">$</span>}
            label="Daily Spend Limit"
            value={draft.spendDaily}
            onChange={(v) => setDraft({ ...draft, spendDaily: v })}
            min={50}
            max={5000}
            step={50}
            format={(v) => `$${v.toLocaleString()}`}
            usedLabel={`Used today: $${usedSpend}`}
            usedPct={Math.min(100, (usedSpend / draft.spendDaily) * 100)}
          />

          {/* Daily Time Limit */}
          <Stepper
            icon={<Hourglass className="w-3.5 h-3.5" />}
            label="Daily Time Limit"
            value={draft.timeDailyMin}
            onChange={(v) => setDraft({ ...draft, timeDailyMin: v })}
            min={30}
            max={720}
            step={30}
            format={(v) => `${Math.floor(v / 60)}h ${v % 60 ? `${v % 60}m` : ""}`.trim()}
            usedLabel={`Used today: ${Math.floor(usedTimeMin / 60)}h ${usedTimeMin % 60}m`}
            usedPct={Math.min(100, (usedTimeMin / draft.timeDailyMin) * 100)}
          />

          {/* Reality Check */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Bell className="w-3.5 h-3.5 text-[hsl(var(--gold))]" />
                <p className="eyebrow text-white">Reality Check</p>
              </div>
              <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider">
                {draft.realityCheckMin === 0 ? "Off" : `Every ${draft.realityCheckMin}m`}
              </p>
            </div>
            <p className="text-[11px] text-muted-foreground mb-3 leading-relaxed">
              We'll show your time + spend at the chosen interval.
            </p>
            <div className="grid grid-cols-5 gap-1.5">
              {realityOptions.map((m) => {
                const active = draft.realityCheckMin === m;
                return (
                  <button
                    key={m}
                    onClick={() => setDraft({ ...draft, realityCheckMin: m })}
                    aria-pressed={active}
                    className={`py-2.5 text-[11px] font-bold uppercase tracking-wider border transition-colors ${
                      active
                        ? "bg-[hsl(var(--gold))] text-black border-[hsl(var(--gold))]"
                        : "border-border text-muted-foreground hover:text-white hover:border-white/40"
                    }`}
                  >
                    {m === 0 ? "Off" : `${m}m`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Notifications */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Smartphone className="w-3.5 h-3.5 text-[hsl(var(--gold))]" />
              <p className="eyebrow text-white">How to Notify</p>
            </div>
            <div className="bg-card border border-border/60 divide-y divide-border/60">
              <ToggleRow
                icon={<Bell className="w-4 h-4" />}
                label="Push notifications"
                caption="On this device"
                value={draft.notifyPush}
                onChange={(v) => setDraft({ ...draft, notifyPush: v })}
              />
              <ToggleRow
                icon={<MessageSquare className="w-4 h-4" />}
                label="SMS"
                caption="To ••• 4471"
                value={draft.notifySms}
                onChange={(v) => setDraft({ ...draft, notifySms: v })}
              />
              <ToggleRow
                icon={<Mail className="w-4 h-4" />}
                label="Email"
                caption="bond@••• .com"
                value={draft.notifyEmail}
                onChange={(v) => setDraft({ ...draft, notifyEmail: v })}
              />
            </div>
          </div>

          {/* Self-Exclusion */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Lock className="w-3.5 h-3.5 text-[hsl(var(--blood))]" />
              <p className="eyebrow text-[hsl(var(--blood))]">Self-Exclusion</p>
            </div>
            <p className="text-[11px] text-muted-foreground mb-3 leading-relaxed">
              Block your account from play for a fixed period. Cannot be reversed early.
            </p>
            <div className="grid grid-cols-4 gap-1.5">
              {["24h", "7d", "30d", "6mo"].map((p) => (
                <button
                  key={p}
                  onClick={() => onStartBreak(p === "24h" ? 24 * 60 : p === "7d" ? 7 * 24 * 60 : p === "30d" ? 30 * 24 * 60 : 180 * 24 * 60)}
                  className="py-2.5 text-[11px] font-bold uppercase tracking-wider border border-[hsl(var(--blood))]/50 text-[hsl(var(--blood))] hover:bg-[hsl(var(--blood))] hover:text-white transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Helpline */}
          <a
            href="tel:18004262537"
            className="block bg-black border border-[hsl(var(--gold))]/40 p-4 hover:border-[hsl(var(--gold))] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="bg-[hsl(var(--gold))] text-black w-10 h-10 flex items-center justify-center rounded-full">
                <Phone className="w-4 h-4" strokeWidth={2.5} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="eyebrow text-[hsl(var(--gold))] mb-0.5">24/7 Confidential</p>
                <p className="font-serif text-lg text-white leading-tight">1-800-GAMBLER</p>
                <p className="text-[10px] text-muted-foreground font-mono mt-0.5">
                  Problem Gambling Helpline · Tap to call
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[hsl(var(--gold))] shrink-0" strokeWidth={2.5} />
            </div>
          </a>
        </div>

        {/* Sticky footer save */}
        <div className="border-t border-border/50 px-5 py-4 bg-background">
          <button
            onClick={() => onSave(draft)}
            disabled={!dirty}
            className="w-full bg-[hsl(var(--gold))] text-black py-3.5 font-bold text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[hsl(45_100%_60%)] transition-colors"
          >
            <Check className="w-4 h-4" strokeWidth={3} />
            {dirty ? "Save Changes" : "Up to Date"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Stepper({
  icon,
  label,
  value,
  onChange,
  min,
  max,
  step,
  format,
  usedLabel,
  usedPct,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  usedLabel: string;
  usedPct: number;
}) {
  const dec = () => onChange(Math.max(min, value - step));
  const inc = () => onChange(Math.min(max, value + step));
  const overshoot = usedPct >= 80;

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[hsl(var(--gold))]">{icon}</span>
        <p className="eyebrow text-white">{label}</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={dec}
          aria-label={`Decrease ${label}`}
          disabled={value <= min}
          className="w-11 h-11 border border-border text-white flex items-center justify-center hover:border-[hsl(var(--gold))] hover:text-[hsl(var(--gold))] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Minus className="w-4 h-4" strokeWidth={2.5} />
        </button>
        <div className="flex-1 h-11 bg-card border border-border/60 flex items-center justify-center">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={value}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="font-serif text-2xl text-white tabular-nums"
            >
              {format(value)}
            </motion.span>
          </AnimatePresence>
        </div>
        <button
          onClick={inc}
          aria-label={`Increase ${label}`}
          disabled={value >= max}
          className="w-11 h-11 border border-border text-white flex items-center justify-center hover:border-[hsl(var(--gold))] hover:text-[hsl(var(--gold))] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Plus className="w-4 h-4" strokeWidth={2.5} />
        </button>
      </div>
      <div className="mt-2.5">
        <div className="flex items-center justify-between text-[10px] mb-1 font-mono">
          <span className="text-muted-foreground">{usedLabel}</span>
          <span className={overshoot ? "text-[hsl(var(--gold))] font-bold" : "text-muted-foreground"}>
            {Math.round(usedPct)}%
          </span>
        </div>
        <div className="h-1 bg-border overflow-hidden">
          <motion.div
            className={`h-full ${overshoot ? "bg-[hsl(var(--gold))]" : "bg-white/70"}`}
            initial={false}
            animate={{ width: `${usedPct}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>
    </div>
  );
}

function ToggleRow({
  icon,
  label,
  caption,
  value,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  caption: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!value)}
      aria-pressed={value}
      className="w-full flex items-center gap-3 p-4 text-left hover:bg-white/[0.03] transition-colors"
    >
      <div className={`w-9 h-9 flex items-center justify-center shrink-0 ${value ? "text-[hsl(var(--gold))] bg-[hsl(var(--gold))]/10" : "text-muted-foreground bg-white/[0.04]"}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-white font-medium">{label}</p>
        <p className="text-[11px] text-muted-foreground font-mono">{caption}</p>
      </div>
      {/* iOS-style toggle */}
      <div
        className={`relative w-10 h-6 rounded-full transition-colors ${
          value ? "bg-[hsl(var(--gold))]" : "bg-border"
        }`}
      >
        <motion.div
          className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow"
          animate={{ x: value ? 16 : 0 }}
          transition={{ type: "spring", damping: 22, stiffness: 320 }}
        />
      </div>
    </button>
  );
}

/* ============================================================
   BreakLockOverlay — full-frame lock w/ live countdown.
   ============================================================ */
function BreakLockOverlay({ until, onEnd }: { until: number; onEnd: () => void }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const ms = Math.max(0, until - now);
  useEffect(() => {
    if (ms === 0) onEnd();
  }, [ms, onEnd]);

  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Cool-down break in progress"
      className="absolute inset-0 z-[70] bg-[hsl(var(--blood))] flex flex-col items-center justify-center text-white p-8 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Subtle pulse */}
      <motion.div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        animate={{ boxShadow: ["inset 0 0 60px hsl(0 0% 0% / 0.5)", "inset 0 0 100px hsl(0 0% 0% / 0.7)", "inset 0 0 60px hsl(0 0% 0% / 0.5)"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="bg-black/30 border-2 border-[hsl(var(--gold))]/60 w-20 h-20 rounded-full flex items-center justify-center mb-6"
      >
        <Pause className="w-9 h-9 text-[hsl(var(--gold))]" strokeWidth={2.5} fill="currentColor" />
      </motion.div>

      <p className="eyebrow text-[hsl(var(--gold))] mb-2">On Break</p>
      <h2 className="font-serif text-5xl leading-none mb-1">Take a beat.</h2>
      <p className="font-serif italic text-2xl text-[hsl(var(--gold))] mb-8">Unplug. Reset.</p>

      <div className="flex items-end gap-2 font-mono tabular-nums mb-3">
        {h > 0 && (
          <>
            <span className="text-6xl font-bold leading-none">{h.toString().padStart(2, "0")}</span>
            <span className="text-2xl pb-1 opacity-70">h</span>
          </>
        )}
        <span className="text-6xl font-bold leading-none">{m.toString().padStart(2, "0")}</span>
        <span className="text-2xl pb-1 opacity-70">m</span>
        <span className="text-6xl font-bold leading-none">{s.toString().padStart(2, "0")}</span>
        <span className="text-2xl pb-1 opacity-70">s</span>
      </div>
      <p className="text-xs uppercase tracking-[0.2em] font-bold opacity-80 mb-10">
        App locked until break ends
      </p>

      <div className="border-t border-white/20 pt-5 max-w-[260px]">
        <p className="text-[11px] opacity-80 mb-3 leading-relaxed">
          Need to talk to someone?
        </p>
        <a
          href="tel:18004262537"
          className="bg-black/30 border border-[hsl(var(--gold))]/50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-black/50 transition-colors"
        >
          <Phone className="w-3.5 h-3.5" strokeWidth={2.5} />
          1-800-GAMBLER
        </a>
      </div>

      {/* Dev-only fast-forward escape: long press on subtle dot. Not labeled. */}
      <button
        onClick={onEnd}
        aria-label="End break (demo)"
        title="End break (demo only)"
        className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-white/15 hover:bg-white/40 transition-colors"
      />
    </motion.div>
  );
}

/* ============================================================
   BirthdaySection — countdown to next birthday + tappable surprise.
   Brand-only palette. Uses Nov 11 (Bond's canonical birthday) and
   recomputes "next" each render so it always points to a future date.
   ============================================================ */
function BirthdaySection() {
  // Compute next Nov 11 from "now". If today is past Nov 11, roll to next year.
  const targetDate = useMemo(() => {
    const now = new Date();
    const year = now.getMonth() > 10 || (now.getMonth() === 10 && now.getDate() > 11)
      ? now.getFullYear() + 1
      : now.getFullYear();
    return new Date(year, 10, 11, 0, 0, 0); // month 10 = November
  }, []);

  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const ms = Math.max(0, targetDate.getTime() - now.getTime());
  const days = Math.floor(ms / 86400000);
  const hours = Math.floor((ms % 86400000) / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);

  const dateLabel = targetDate.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).toUpperCase();

  return (
    <section>
      <div className="flex items-baseline gap-3 mb-3">
        <span className="font-mono text-xs text-[hsl(var(--gold))]">03</span>
        <div className="rule-gold h-[2px] w-6 mb-1" />
        <h3 className="font-serif text-xl text-white">Birthday</h3>
      </div>

      {/* Countdown card — ink slab w/ confetti pattern + roving gold glow */}
      <div className="relative bg-black border border-[hsl(var(--gold))]/30 overflow-hidden">
        {/* Confetti dot pattern */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.10] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(hsl(var(--gold)) 1px, transparent 1.5px), radial-gradient(hsl(var(--blood)) 1px, transparent 1.5px)",
            backgroundSize: "22px 22px, 22px 22px",
            backgroundPosition: "0 0, 11px 11px",
          }}
        />
        {/* Roving gold glow */}
        <motion.div
          aria-hidden
          className="absolute -inset-[40%] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, hsl(var(--gold) / 0.18) 0%, transparent 55%)",
          }}
          animate={{ x: ["-10%", "10%", "-10%"], y: ["-8%", "8%", "-8%"] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Cake className="w-3.5 h-3.5 text-[hsl(var(--gold))]" />
              <p className="eyebrow text-[hsl(var(--gold))]">Your Day</p>
            </div>
            <p className="font-mono text-[10px] text-white/55 tracking-wider">{dateLabel}</p>
          </div>

          <h4 className="font-serif text-3xl text-white leading-[0.95] mb-1">
            Turning <em className="italic font-normal text-[hsl(var(--gold))]">Forty&#8209;One.</em>
          </h4>
          <p className="text-xs text-white/60 mb-5 font-mono">
            Counting down to a night on the house.
          </p>

          {/* Countdown grid */}
          <div className="grid grid-cols-4 gap-2 pt-4 border-t border-white/15">
            <CountCell value={days} label="Days" />
            <CountCell value={hours} label="Hrs" />
            <CountCell value={minutes} label="Min" />
            <CountCell value={seconds} label="Sec" pulse />
          </div>
        </div>
      </div>

      {/* Birthday Surprise — tappable gift box */}
      <div className="mt-3">
        <BirthdaySurprise />
      </div>
    </section>
  );
}

function CountCell({ value, label, pulse = false }: { value: number; label: string; pulse?: boolean }) {
  const display = value.toString().padStart(2, "0");
  return (
    <div className="text-center">
      <div className="relative h-12 flex items-center justify-center bg-[hsl(var(--ink))] border border-white/10 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={display}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-2xl tabular-nums text-white font-bold leading-none"
          >
            {display}
          </motion.span>
        </AnimatePresence>
        {pulse && (
          <motion.span
            aria-hidden
            className="absolute bottom-1 right-1 w-1 h-1 rounded-full bg-[hsl(var(--gold))]"
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </div>
      <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/55 mt-1.5">
        {label}
      </p>
    </div>
  );
}

const BIRTHDAY_REWARDS = [
  { icon: Wine, label: "Bottle Service", caption: "Complimentary champagne, table-side" },
  { icon: Utensils, label: "Steakhouse Dinner for Two", caption: "On the house at the chophouse" },
  { icon: Gift, label: "$100 Free Play", caption: "Loaded to your card on Nov 11" },
];

function BirthdaySurprise() {
  const [opened, setOpened] = useState(false);
  const [rewardIdx] = useState(() => Math.floor(Math.random() * BIRTHDAY_REWARDS.length));
  const reward = BIRTHDAY_REWARDS[rewardIdx];
  const Icon = reward.icon;

  return (
    <button
      onClick={() => setOpened(true)}
      disabled={opened}
      aria-label={opened ? `Birthday reward: ${reward.label}` : "Open your birthday surprise"}
      className="w-full bg-[hsl(var(--blood))] text-white p-5 relative overflow-hidden text-left disabled:cursor-default active:scale-[0.99] transition-transform"
    >
      {/* Diagonal stripe pattern */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.10] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, hsl(var(--gold)) 0 1px, transparent 1px 14px)",
        }}
      />

      {/* Pulsing gold edge — only while unopened */}
      {!opened && (
        <motion.div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          animate={{
            boxShadow: [
              "inset 0 0 0px 0px hsl(var(--gold) / 0)",
              "inset 0 0 28px 2px hsl(var(--gold) / 0.45)",
              "inset 0 0 0px 0px hsl(var(--gold) / 0)",
            ],
          }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* Sweeping shimmer */}
      {!opened && (
        <motion.div
          aria-hidden
          className="absolute inset-y-0 -left-1/2 w-1/2 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.45), transparent)",
            transform: "skewX(-20deg)",
          }}
          animate={{ x: ["0%", "400%"] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.4, ease: "easeInOut" }}
        />
      )}

      {/* Confetti burst on open */}
      <AnimatePresence>
        {opened && (
          <>
            {Array.from({ length: 14 }).map((_, i) => {
              const angle = (i / 14) * Math.PI * 2;
              const dist = 80 + Math.random() * 40;
              const x = Math.cos(angle) * dist;
              const y = Math.sin(angle) * dist;
              const colors = ["hsl(var(--gold))", "hsl(var(--bone))", "#ffffff"];
              return (
                <motion.span
                  key={`c-${i}`}
                  aria-hidden
                  className="absolute left-1/2 top-1/2 w-1.5 h-1.5 pointer-events-none"
                  style={{ background: colors[i % colors.length] }}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                  animate={{ x, y, opacity: 0, scale: 1 }}
                  transition={{ duration: 1.1, ease: "easeOut" }}
                />
              );
            })}
          </>
        )}
      </AnimatePresence>

      <div className="relative flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <PartyPopper className="w-3.5 h-3.5 text-[hsl(var(--gold))]" />
          <p className="eyebrow text-[hsl(var(--gold))]">Birthday Surprise</p>
        </div>
        <motion.div
          animate={!opened ? { rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.6, ease: "easeInOut" }}
        >
          <Sparkles className="w-3.5 h-3.5 text-[hsl(var(--gold))]" />
        </motion.div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {!opened ? (
          <motion.div
            key="closed"
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25 }}
            className="relative flex items-center gap-4"
          >
            {/* Drifting sparkle particles */}
            {[0, 1, 2].map((i) => (
              <motion.span
                key={`spark-${i}`}
                aria-hidden
                className="absolute w-1 h-1 rounded-full bg-[hsl(var(--gold))] pointer-events-none"
                style={{ left: `${10 + i * 8}%`, top: "70%" }}
                animate={{
                  y: [0, -32, -48],
                  opacity: [0, 0.9, 0],
                  scale: [0.4, 1, 0.4],
                }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  delay: i * 0.6,
                  ease: "easeOut",
                }}
              />
            ))}

            <div className="relative shrink-0">
              {/* Expanding tap-ripple rings */}
              {[0, 1].map((i) => (
                <motion.span
                  key={`ring-${i}`}
                  aria-hidden
                  className="absolute inset-0 rounded border border-[hsl(var(--gold))]"
                  animate={{ scale: [1, 1.8], opacity: [0.65, 0] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    delay: i * 0.9,
                    ease: "easeOut",
                  }}
                />
              ))}
              <motion.div
                animate={{
                  rotate: [-3, 3, -8, 8, -3, 3, 0, 0, 0, 0],
                  y: [0, -2, -4, -2, 0, 0, 0, 0, 0, 0],
                  scale: [1, 1, 1.05, 1, 1, 1, 1, 1, 1, 1],
                }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                className="bg-[hsl(var(--gold))] text-black w-14 h-14 flex items-center justify-center rounded shadow-[0_0_22px_-2px_hsl(var(--gold)/0.7)]"
              >
                <Gift className="w-7 h-7" strokeWidth={2.25} />
              </motion.div>
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="font-serif text-xl leading-tight text-white">
                A gift, on us.
              </h4>
              <motion.p
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="text-[10px] uppercase tracking-[0.18em] font-bold text-[hsl(var(--gold))] mt-1.5"
              >
                Tap to open early →
              </motion.p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="opened"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", damping: 22, stiffness: 240 }}
            className="relative flex items-center gap-4"
          >
            <motion.div
              initial={{ scale: 0.6, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", damping: 14, stiffness: 220, delay: 0.05 }}
              className="bg-[hsl(var(--gold))] text-black w-14 h-14 flex items-center justify-center rounded shrink-0 shadow-[0_0_22px_-2px_hsl(var(--gold)/0.7)]"
            >
              <Icon className="w-7 h-7" strokeWidth={2.25} />
            </motion.div>
            <div className="flex-1 min-w-0">
              <p className="eyebrow text-[hsl(var(--gold))] mb-1">Unlocked</p>
              <h4 className="font-serif text-xl leading-tight text-white">
                {reward.label}
              </h4>
              <p className="text-[11px] text-white/75 mt-1 leading-snug">
                {reward.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}

function ProfileLink({ icon, label, border = true }: { icon: React.ReactNode, label: string, border?: boolean }) {
  return (
    <div className={`flex items-center justify-between p-4 active:bg-[hsl(var(--navy))] transition-colors ${border ? 'border-b border-border/50' : ''}`}>
      <div className="flex items-center gap-3">
        <div className="text-[hsl(var(--gold))] [&>svg]:w-5 [&>svg]:h-5">{icon}</div>
        <span className="text-white font-medium">{label}</span>
      </div>
      <ChevronRight className="w-5 h-5 text-muted-foreground" />
    </div>
  );
}
