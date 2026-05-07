import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { tablesData, waitlistData } from "@/lib/mockData";
import { useAppState } from "@/lib/AppStateContext";
import { Users, Clock, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const filters = ["All", "No Limit", "PLO", "Limit", "Tournaments", "Specialty"];

type Tab = "floor" | "waitlist";

function readTabFromSearch(): Tab {
  if (typeof window === "undefined") return "floor";
  const tab = new URLSearchParams(window.location.search).get("tab");
  return tab === "waitlist" ? "waitlist" : "floor";
}

export default function Tables() {
  const [location, setLocation] = useLocation();
  const [tab, setTab] = useState<Tab>(() => readTabFromSearch());

  // Sync tab if the URL changes (e.g., redirect from /waitlist or external nav).
  useEffect(() => {
    setTab(readTabFromSearch());
  }, [location]);

  const switchTab = (next: Tab) => {
    setTab(next);
    const search = next === "waitlist" ? "?tab=waitlist" : "";
    // Update URL without reloading or pushing a new history entry per tap.
    window.history.replaceState(null, "", `/tables${search}`);
  };

  const [activeFilter, setActiveFilter] = useState("All");
  const filteredTables = tablesData.filter((t) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "No Limit" && t.game.includes("NL")) return true;
    if (activeFilter === "PLO" && t.game.includes("PLO")) return true;
    if (activeFilter === "Limit" && t.game === "4/8 Limit") return true;
    if (activeFilter === "Tournaments" && t.game.includes("Tournament")) return true;
    if (activeFilter === "Specialty" && t.category === "specialty") return true;
    return false;
  });

  return (
    <div className="flex flex-col min-h-full">
      {/* Editorial header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="rule-gold h-[2px] w-8" />
          <p className="eyebrow text-[hsl(var(--gold))]">Live Floor</p>
        </div>
        <h2 className="font-serif text-5xl text-white leading-[0.95] tracking-tight mb-2">
          The<br />
          <em className="italic font-normal text-[hsl(var(--gold))]">Tables.</em>
        </h2>
        <p className="text-sm text-muted-foreground mt-3">
          {tab === "floor"
            ? `${filteredTables.length} active · updated live`
            : `${waitlistData.length} live lists · join in seconds`}
        </p>
      </div>

      {/* Tab switcher: Floor / Waitlist */}
      <div className="px-5 pb-4">
        <div
          role="tablist"
          aria-label="Tables view"
          className="relative bg-card border border-border p-1 grid grid-cols-2 gap-1"
        >
          {(["floor", "waitlist"] as Tab[]).map((t) => {
            const isActive = tab === t;
            return (
              <button
                key={t}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${t}`}
                id={`tab-${t}`}
                onClick={() => switchTab(t)}
                className="relative py-3 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors"
              >
                {isActive && (
                  <motion.span
                    layoutId="tablesTabPill"
                    className="absolute inset-0 bg-[hsl(var(--gold))]"
                    transition={{ type: "spring", damping: 24, stiffness: 280 }}
                  />
                )}
                <span className={`relative ${isActive ? "text-black" : "text-muted-foreground"}`}>
                  {t === "floor" ? "Floor" : "Waitlist"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {tab === "floor" ? (
          <motion.div
            key="floor"
            id="panel-floor"
            role="tabpanel"
            aria-labelledby="tab-floor"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <FloorView
              filteredTables={filteredTables}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              onJoinWaitlist={() => switchTab("waitlist")}
            />
          </motion.div>
        ) : (
          <motion.div
            key="waitlist"
            id="panel-waitlist"
            role="tabpanel"
            aria-labelledby="tab-waitlist"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <WaitlistView />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- Floor view ---------------- */

function FloorView({
  filteredTables,
  activeFilter,
  onFilterChange,
  onJoinWaitlist,
}: {
  filteredTables: typeof tablesData;
  activeFilter: string;
  onFilterChange: (f: string) => void;
  onJoinWaitlist: () => void;
}) {
  return (
    <>
      {/* Filter chips */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2 px-5 pb-5">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            aria-pressed={activeFilter === f}
            className={`whitespace-nowrap px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
              activeFilter === f
                ? "bg-[hsl(var(--gold))] text-black"
                : "bg-card border border-border text-muted-foreground hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="px-5 space-y-2 pb-8">
        {filteredTables.map((table, i) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            key={table.id}
            className="bg-card border-l-4 border-[hsl(var(--gold))] flex items-center justify-between p-4"
          >
            <div className="flex items-center gap-4 min-w-0 flex-1">
              <div className="w-14 h-14 bg-[hsl(var(--navy))] flex items-center justify-center shrink-0">
                <span className="font-serif text-2xl text-[hsl(var(--gold))]">
                  {table.number}
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-xl text-white leading-tight truncate">{table.game}</h3>
                <div className="flex items-center gap-2 mt-1.5 text-[10px] text-muted-foreground uppercase tracking-wider font-bold">
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    <span className="font-mono tabular-nums">{table.players}/{table.maxSeats}</span>
                  </span>
                  {table.category === "specialty" && (
                    <span className="text-[hsl(var(--gold))]/85 border border-[hsl(var(--gold))]/40 px-1.5 py-px tracking-[0.14em]">
                      Specialty
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="text-right">
              <StatusPill status={table.status} seatsOpen={table.seatsOpen} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA — jump to waitlist */}
      <div className="px-5 pb-8">
        <button
          onClick={onJoinWaitlist}
          className="w-full bg-[hsl(var(--blood))] text-white py-4 px-5 flex items-center justify-between hover:bg-[hsl(var(--blood))]/90 transition-colors active:scale-[0.99]"
        >
          <div className="text-left">
            <p className="font-serif text-xl leading-none">
              Don't see a seat? <em className="italic font-normal text-[hsl(var(--gold))]">Join the list.</em>
            </p>
            <p className="text-[10px] uppercase tracking-[0.18em] mt-1.5 opacity-80">
              We'll text you when one opens
            </p>
          </div>
          <ArrowUpRight className="w-5 h-5 text-[hsl(var(--gold))]" strokeWidth={2.5} />
        </button>
      </div>
    </>
  );
}

/* ---------------- Waitlist view ---------------- */

function WaitlistView() {
  const { waitlist, joinWaitlist, leaveWaitlist } = useAppState();
  const [selectedGame, setSelectedGame] = useState<typeof waitlistData[0] | null>(null);

  const handleJoin = () => {
    if (selectedGame) {
      joinWaitlist(selectedGame.id, selectedGame.game);
      setSelectedGame(null);
    }
  };

  // Close modal on Escape — attach listener once, read latest via ref
  // so we don't lose keystrokes during re-attach.
  const selectedGameRef = useRef(selectedGame);
  selectedGameRef.current = selectedGame;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedGameRef.current) {
        setSelectedGame(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {waitlist && (
        <div className="mx-5 mb-6 bg-[hsl(var(--blood))] text-white relative">
          <button
            onClick={leaveWaitlist}
            aria-label="Leave waitlist"
            className="absolute top-3 right-3 text-white/60 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="p-6">
            <p className="eyebrow opacity-80 mb-1">Your Status</p>
            <h3 className="font-serif text-2xl mb-5">{waitlist.gameName}</h3>
            <div className="grid grid-cols-2 gap-6 pt-5 border-t border-white/15">
              <div>
                <p className="eyebrow opacity-70 mb-1">Position</p>
                <p className="font-serif text-4xl">{waitlist.position}</p>
              </div>
              <div>
                <p className="eyebrow opacity-70 mb-1">ETA</p>
                <p className="font-serif text-4xl">{waitlist.etaMinutes}m</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="px-5 space-y-3 pb-8">
        {waitlistData.map((game, i) => {
          const isJoined = waitlist?.gameId === game.id;
          return (
            <article key={game.id} className="bg-card border-l-4 border-[hsl(var(--gold))] p-5">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[hsl(var(--gold))]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-2xl text-white leading-tight">{game.game}</h3>
                </div>
                <div className="text-right">
                  <p className="font-serif text-xl text-white">{game.activeTables}</p>
                  <p className="eyebrow text-muted-foreground">Tables</p>
                </div>
              </div>

              <div className="flex items-center gap-5 mb-4 text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span className="font-medium text-white">{game.waiting}</span>
                  <span>waiting</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span className="font-medium text-white">~{game.eta}m</span>
                </div>
              </div>

              <button
                onClick={() => setSelectedGame(game)}
                disabled={isJoined}
                className={`w-full py-3.5 font-bold text-xs uppercase tracking-wider flex items-center justify-between px-4 transition-all ${
                  isJoined
                    ? "bg-[hsl(var(--bone))] text-black"
                    : "bg-[hsl(var(--gold))] text-black hover:bg-[hsl(var(--gold))]/90 group"
                }`}
              >
                <span>{isJoined ? "Already Joined" : "Join the List"}</span>
                {!isJoined && (
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2.5}
                  />
                )}
              </button>
            </article>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Confirm join ${selectedGame.game} waitlist`}
            className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedGame(null);
            }}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-background w-full sm:w-[380px] border-t-4 border-[hsl(var(--gold))] sm:border-t-0 sm:border-l-4 p-7 pb-safe"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="eyebrow text-[hsl(var(--gold))] mb-2">Confirm</p>
                  <h3 className="font-serif text-3xl text-white leading-tight">
                    {selectedGame.game}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedGame(null)}
                  aria-label="Close"
                  className="text-muted-foreground hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-5 mb-7">
                <div>
                  <label className="eyebrow text-muted-foreground mb-2 block">Seat Preference</label>
                  <div className="flex gap-2">
                    <button className="flex-1 py-3 bg-[hsl(var(--gold))] text-black font-bold text-xs uppercase tracking-wider">
                      Any
                    </button>
                    <button className="flex-1 py-3 bg-card border border-border text-muted-foreground font-bold text-xs uppercase tracking-wider">
                      Specific
                    </button>
                  </div>
                </div>

                <div>
                  <label className="eyebrow text-muted-foreground mb-2 block">Phone</label>
                  <input
                    type="tel"
                    defaultValue="(555) 123-4567"
                    className="w-full bg-card border border-border px-4 py-3 text-white outline-none focus:border-[hsl(var(--gold))]"
                  />
                </div>
              </div>

              <button
                onClick={handleJoin}
                className="w-full bg-[hsl(var(--blood))] text-white py-4 font-bold uppercase tracking-wider text-sm flex items-center justify-between px-6 group"
              >
                <span>Confirm Join</span>
                <ArrowUpRight
                  className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2.5}
                />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function StatusPill({ status, seatsOpen }: { status: string; seatsOpen: number }) {
  if (status === "Open") {
    return (
      <div className="bg-[hsl(var(--gold))] text-black px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider">
        {seatsOpen} {seatsOpen === 1 ? "Seat" : "Seats"} Open
      </div>
    );
  }
  if (status === "Starting Soon") {
    return (
      <div className="bg-[hsl(var(--bone))] text-black px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider">
        Starting Soon
      </div>
    );
  }
  return (
    <div className="bg-[hsl(var(--blood))] text-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider">
      Full
    </div>
  );
}
