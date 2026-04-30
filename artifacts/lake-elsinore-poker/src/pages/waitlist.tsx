import { useState } from "react";
import { waitlistData } from "@/lib/mockData";
import { useAppState } from "@/lib/AppStateContext";
import { Clock, Users, X } from "lucide-react";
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
    <div className="p-4 flex flex-col min-h-full">
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-white mb-2">Live Waitlists</h2>
        <p className="text-sm text-muted-foreground">Select a game to join the list.</p>
      </div>

      {waitlist && (
        <div className="mb-6 bg-primary/10 border border-primary/30 rounded-2xl p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <button onClick={leaveWaitlist} className="text-muted-foreground hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
          <h3 className="text-sm text-primary font-medium uppercase tracking-wider mb-1">Your Status</h3>
          <p className="text-xl font-serif text-white mb-4">{waitlist.gameName}</p>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Position</p>
              <p className="text-2xl font-bold text-white">{waitlist.position}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Est. Time</p>
              <p className="text-2xl font-bold text-white">{waitlist.etaMinutes}m</p>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3 pb-8">
        {waitlistData.map((game) => (
          <div key={game.id} className="bg-card border border-border rounded-2xl p-4 flex flex-col">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-serif text-white">{game.game}</h3>
              <div className="text-right">
                <p className="text-sm font-medium text-white">{game.activeTables} Tables</p>
                <p className="text-xs text-muted-foreground">Active</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Users className="w-4 h-4" />
                <span>{game.waiting} Waiting</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>~{game.eta}m</span>
              </div>
            </div>

            <button 
              onClick={() => setSelectedGame(game)}
              disabled={waitlist?.gameId === game.id}
              className="w-full py-2.5 rounded-xl border border-primary/50 text-primary font-medium hover:bg-primary/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {waitlist?.gameId === game.id ? "Already Joined" : "Join List"}
            </button>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedGame && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-card w-full sm:w-[350px] rounded-t-3xl sm:rounded-3xl border border-border p-6 pb-safe"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-serif text-white">Join {selectedGame.game}</h3>
                <button onClick={() => setSelectedGame(null)} className="text-muted-foreground">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4 mb-8">
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">Seat Preference</label>
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 rounded-lg bg-secondary text-white border border-primary/30">Any</button>
                    <button className="flex-1 py-2 rounded-lg bg-background border border-border text-muted-foreground">Seat 1/9</button>
                  </div>
                </div>
                
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">Phone Number</label>
                  <input type="tel" defaultValue="(555) 123-4567" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-white outline-none focus:border-primary" />
                </div>
              </div>

              <button 
                onClick={handleJoin}
                className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-semibold text-lg"
              >
                Confirm Join
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
