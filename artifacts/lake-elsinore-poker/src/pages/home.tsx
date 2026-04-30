import { Link } from "wouter";
import { useAppState } from "@/lib/AppStateContext";
import { ChevronRight, Clock, Users, Coffee, Gift, MessageSquare, Bell } from "lucide-react";
import logoUrl from "@/assets/lake-elsinore-logo.png";

export default function Home() {
  const { waitlist } = useAppState();

  return (
    <div className="flex flex-col min-h-full pb-8">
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
        <div className="absolute bottom-0 left-0 p-6 w-full">
          <p className="text-xs text-primary font-medium tracking-[0.25em] uppercase mb-2">Poker Room</p>
          <h1 className="text-3xl font-serif text-white">Welcome back, James.</h1>
          <p className="text-primary mt-1 font-medium tracking-wide">Platinum Member</p>
        </div>
      </div>

      <div className="px-4 space-y-6 -mt-2 relative z-10">
        
        {/* Active Waitlist Status */}
        {waitlist ? (
          <div className="bg-card border border-primary/30 rounded-2xl p-5 shadow-lg shadow-primary/5">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Current Waitlist</h2>
                <p className="text-xl font-serif text-white mt-1">{waitlist.gameName}</p>
              </div>
              <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                Pos: {waitlist.position}
              </div>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span className="text-sm">Est. {waitlist.etaMinutes} mins</span>
            </div>
          </div>
        ) : (
          <Link href="/waitlist">
            <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between active:scale-[0.98] transition-transform">
              <div>
                <h2 className="text-lg font-serif text-white">Join a Waitlist</h2>
                <p className="text-sm text-muted-foreground mt-1">Skip the line at the host desk.</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <ChevronRight className="w-5 h-5" />
              </div>
            </div>
          </Link>
        )}

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-4 gap-3">
          <QuickAction href="/tables" icon={<Users />} label="Tables" />
          <QuickAction href="/food" icon={<Coffee />} label="Service" />
          <QuickAction href="/promotions" icon={<Gift />} label="Promos" />
          <QuickAction href="/chat" icon={<MessageSquare />} label="Desk" />
        </div>

        {/* Upcoming Tournament */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif text-lg text-white">Featured Event</h3>
            <Link href="/tournaments">
              <span className="text-sm text-primary hover:underline">View All</span>
            </Link>
          </div>
          <div className="bg-secondary rounded-2xl p-5 border border-border">
            <div className="text-xs text-primary font-semibold tracking-wider uppercase mb-2">Tonight, 6:00 PM</div>
            <h4 className="text-xl font-serif text-white mb-2">Friday Night Deep Stack</h4>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-sm text-muted-foreground">$150 Buy-in</p>
                <p className="text-sm text-muted-foreground">25,000 Chips</p>
              </div>
              <Link href="/tournaments">
                <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-white/90 transition-colors">
                  Details
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* Secondary Links */}
        <div className="space-y-2">
          <SecondaryLink href="/alerts" icon={<Bell />} label="Smart Game Alerts" />
        </div>

      </div>
    </div>
  );
}

function QuickAction({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href}>
      <button className="w-full flex flex-col items-center gap-2 p-3 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors active:scale-95">
        <div className="text-muted-foreground [&>svg]:w-5 [&>svg]:h-5">
          {icon}
        </div>
        <span className="text-[11px] font-medium text-white">{label}</span>
      </button>
    </Link>
  );
}

function SecondaryLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href}>
      <div className="flex items-center justify-between p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors">
        <div className="flex items-center gap-3">
          <div className="text-primary [&>svg]:w-5 [&>svg]:h-5">{icon}</div>
          <span className="font-medium text-white">{label}</span>
        </div>
        <ChevronRight className="w-5 h-5 text-muted-foreground" />
      </div>
    </Link>
  );
}
