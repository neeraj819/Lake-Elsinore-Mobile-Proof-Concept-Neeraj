import { useState } from "react";
import { waitlistData } from "@/lib/mockData";
import { useAppState } from "@/lib/AppStateContext";
import { Clock, Users, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Waitlist() {
  const { waitlist, joinWaitlist, leaveWaitlist } = useAppState();
  const [selectedGame, setSelectedGame] = useState<typeof waitlistData[0] | null>(null);

  const handleJoin = () => {
    if (selectedGame) {
      joinWaitlist(selectedGame.id, selectedGame.game);
      setSelectedGame(null);
    }
  };

  return (
    <div className="flex flex-col min-h-full">
      <div className="px-5 pt-6 pb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="rule-gold h-[2px] w-8" />
          <p className="eyebrow text-[hsl(var(--gold))]">The List</p>
        </div>
        <h2 className="font-serif text-5xl text-white leading-[0.95] tracking-tight">
          Live<br /><em className="italic font-normal text-[hsl(var(--gold))]">Waitlists.</em>
        </h2>
      </div>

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
                  <span className="font-mono text-xs text-[hsl(var(--gold))]">{String(i + 1).padStart(2, "0")}</span>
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
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.5} />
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
            className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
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
                  <h3 className="font-serif text-3xl text-white leading-tight">{selectedGame.game}</h3>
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
                    <button className="flex-1 py-3 bg-[hsl(var(--gold))] text-black font-bold text-xs uppercase tracking-wider">Any</button>
                    <button className="flex-1 py-3 bg-card border border-border text-muted-foreground font-bold text-xs uppercase tracking-wider">Specific</button>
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
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.5} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
