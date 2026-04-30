import { Settings, ShieldAlert, LogOut, ChevronRight, ArrowUpRight } from "lucide-react";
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
