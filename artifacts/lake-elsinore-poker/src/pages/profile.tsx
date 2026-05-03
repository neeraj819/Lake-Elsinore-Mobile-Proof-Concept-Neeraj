import { Settings, ShieldAlert, LogOut, ChevronRight, ArrowUpRight, Cake, Gift, Sparkles, PartyPopper, Wine, Utensils } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import logoUrl from "@/assets/lake-elsinore-logo.png";

export default function Profile() {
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
          <div className="bg-[hsl(var(--blood))] text-white relative overflow-hidden">
            <div className="absolute top-4 right-4 opacity-15">
              <ShieldAlert className="w-20 h-20" strokeWidth={1.5} />
            </div>
            <div className="p-6">
              <p className="eyebrow opacity-80 mb-2">Play Responsibly</p>
              <h4 className="font-serif text-3xl mb-3 leading-tight">Set limits.<br />Take a break.</h4>
              <p className="text-sm opacity-85 mb-5 max-w-[80%]">
                Access support resources and visit reminders.
              </p>
              <button className="bg-black text-white px-5 py-3 font-bold text-xs uppercase tracking-wider flex items-center gap-2 group">
                <span>Manage Limits</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.5} />
              </button>
            </div>
          </div>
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
    </div>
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
