import React, { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Home, List, LayoutGrid, Award, User, UtensilsCrossed, ChevronLeft } from "lucide-react";
import { useAppState } from "@/lib/AppStateContext";
import { AnimatePresence, motion } from "framer-motion";
import logoUrl from "@/assets/lake-elsinore-logo.png";

export function MobileAppShell({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const isMainTab = ["/", "/food", "/tables", "/rewards", "/profile"].includes(location);

  // Force dark mode on body
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="min-h-[100dvh] w-full bg-black/90 flex items-center justify-center p-0 md:p-8">
      {/* Mobile Frame Container */}
      <div className="relative w-full h-[100dvh] md:h-[844px] md:w-[390px] bg-background md:rounded-[3rem] overflow-hidden md:border-[8px] border-black md:shadow-2xl flex flex-col md:pt-12">
        
        {/* Safe Area Top for notch simulation on desktop */}
        <div className="hidden md:block h-12 w-full bg-background absolute top-0 z-50 pointer-events-none flex justify-center">
          <div className="w-1/3 h-7 bg-black rounded-b-3xl mt-0"></div>
        </div>

        {/* Dynamic Top Bar */}
        {!isMainTab && (
          <div className="h-16 flex items-center px-4 border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-40 pt-safe">
            <Link href="/">
              <button className="p-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors">
                <ChevronLeft className="w-6 h-6" />
              </button>
            </Link>
            <div className="flex-1 flex items-center justify-center -ml-6">
              <img
                src={logoUrl}
                alt="Lake Elsinore Casino"
                className="h-5 w-auto brightness-0 invert opacity-90"
              />
            </div>
          </div>
        )}

        {/* Main Content Area
            Note: page-transition wrapper intentionally does NOT animate opacity.
            Iframes (e.g. the Replit canvas preview) frequently throttle rAF when
            backgrounded, which can leave a motion.div stuck at its initial
            opacity:0 state and make the entire page appear blank. We keep the
            subtle y-translate as polish; the page is always visible regardless
            of whether the animation actually runs. */}
        <div className="flex-1 overflow-y-auto pb-24 pt-safe hide-scrollbar relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={location}
              initial={{ y: 8 }}
              animate={{ y: 0 }}
              exit={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="min-h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Floating Action Button — quick path to the live waitlist */}
        {location === "/" && (
          <div className="absolute bottom-24 right-4 z-50">
            <Link href="/tables?tab=waitlist">
              <button
                aria-label="Join a waitlist"
                className="bg-primary text-primary-foreground rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
              >
                <List className="w-6 h-6" />
              </button>
            </Link>
          </div>
        )}

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 w-full h-20 bg-card/90 backdrop-blur-xl border-t border-border flex items-center justify-around px-2 pb-safe z-50">
          <NavItem href="/" icon={<Home />} label="Home" current={location} />
          <NavItem href="/tables" icon={<LayoutGrid />} label="Tables" current={location} />
          <NavItem href="/food" icon={<UtensilsCrossed />} label="Eat" current={location} />
          <NavItem href="/rewards" icon={<Award />} label="Rewards" current={location} alert />
          <NavItem href="/profile" icon={<User />} label="Profile" current={location} />
        </div>
      </div>
    </div>
  );
}

function NavItem({
  href,
  icon,
  label,
  current,
  alert = false,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  current: string;
  alert?: boolean;
}) {
  const isActive = current === href;
  return (
    <Link href={href}>
      <button
        aria-label={alert ? `${label} — new activity` : label}
        className={`relative flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
      >
        {/* Gold sheen sweep — only when alert is on, clipped to a pill shape */}
        {alert && (
          <span aria-hidden className="absolute inset-x-1 top-2 bottom-3 overflow-hidden pointer-events-none rounded-full">
            <span className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-[hsl(var(--gold))]/45 to-transparent animate-nav-sheen" />
          </span>
        )}

        <div className={`relative [&>svg]:w-5 [&>svg]:h-5 ${isActive ? '[&>svg]:fill-primary/20' : ''}`}>
          {/* Soft gold glow halo behind the icon when alert is on */}
          {alert && (
            <span
              aria-hidden
              className="absolute inset-0 -m-1.5 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, hsl(var(--gold) / 0.35) 0%, transparent 65%)",
              }}
            />
          )}
          <span className="relative inline-block">{icon}</span>
          {alert && (
            <span aria-hidden className="absolute -top-1.5 -right-2 flex w-3 h-3 pointer-events-none">
              <span className="absolute inset-0 rounded-full bg-[hsl(var(--blood))] opacity-75 animate-ping" />
              <span className="relative inline-flex w-3 h-3 rounded-full bg-[hsl(var(--blood))] ring-2 ring-[hsl(var(--card))]" />
            </span>
          )}
        </div>

        {alert ? (
          <span
            className="text-[10px] font-bold bg-clip-text text-transparent animate-nav-label-shimmer"
            style={{
              backgroundImage:
                "linear-gradient(90deg, hsl(var(--gold)) 0%, hsl(var(--bone)) 35%, hsl(var(--gold)) 65%, hsl(var(--bone)) 100%)",
            }}
          >
            {label}
          </span>
        ) : (
          <span className="text-[10px] font-medium">{label}</span>
        )}
      </button>
    </Link>
  );
}
