import { Link } from "wouter";
import { useAppState } from "@/lib/AppStateContext";
import { ArrowUpRight, Users, Coffee, Gift, MessageSquare, Bell } from "lucide-react";
import logoUrl from "@/assets/lake-elsinore-logo.png";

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
        <Link href="/waitlist">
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
        <Link href="/waitlist">
          <div className="bg-[hsl(var(--gold))] text-black px-6 py-5 flex items-center justify-between cursor-pointer group">
            <div>
              <p className="eyebrow opacity-70 mb-1">Skip the host desk</p>
              <p className="font-serif text-2xl">Join a Waitlist</p>
            </div>
            <ArrowUpRight className="w-7 h-7 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.5} />
          </div>
        </Link>
      )}

      <div className="px-5 pt-8 space-y-10">

        {/* Editorial section header */}
        <SectionHeader number="01" label="The Floor" />

        {/* Bold color tiles — agency block grid */}
        <div className="grid grid-cols-2 gap-3">
          <BoldTile href="/tables" icon={<Users />} label="Tables" caption="Live status" tone="blood" />
          <BoldTile href="/food" icon={<Coffee />} label="Service" caption="Order to seat" tone="gold" />
          <BoldTile href="/promotions" icon={<Gift />} label="Promos" caption="Live offers" tone="navy" />
          <BoldTile href="/chat" icon={<MessageSquare />} label="Desk" caption="Talk to a host" tone="bone" />
        </div>

        {/* Tonight section */}
        <div>
          <SectionHeader number="02" label="Tonight" rightLink={{ href: "/tournaments", label: "All events" }} />
          <Link href="/tournaments">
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
          <SectionHeader number="03" label="Signals" />
          <Link href="/alerts">
            <div className="bg-card border-l-4 border-[hsl(var(--blood))] px-5 py-5 flex items-center justify-between cursor-pointer hover:bg-[hsl(var(--navy))] transition-colors">
              <div className="flex items-center gap-4">
                <Bell className="w-5 h-5 text-[hsl(var(--gold))]" />
                <div>
                  <p className="font-medium text-white">Smart Game Alerts</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Get pinged when a seat opens.</p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </Link>
        </div>

      </div>
    </div>
  );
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

function BoldTile({
  href,
  icon,
  label,
  caption,
  tone
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  caption: string;
  tone: "gold" | "blood" | "navy" | "bone";
}) {
  const toneClass = {
    gold: "tile-gold",
    blood: "tile-blood",
    navy: "tile-navy",
    bone: "tile-bone"
  }[tone];

  return (
    <Link
      href={href}
      aria-label={`${label} — ${caption}`}
      className={`${toneClass} w-full aspect-square p-4 flex flex-col justify-between text-left active:scale-[0.97] transition-transform group relative overflow-hidden cursor-pointer`}
    >
      <div className="[&>svg]:w-7 [&>svg]:h-7">{icon}</div>
      <div>
        <p className="font-serif text-2xl leading-none mb-1">{label}</p>
        <p className="text-[10px] uppercase tracking-[0.18em] font-medium opacity-70">{caption}</p>
      </div>
      <ArrowUpRight className="absolute top-3 right-3 w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" strokeWidth={2.5} />
    </Link>
  );
}
