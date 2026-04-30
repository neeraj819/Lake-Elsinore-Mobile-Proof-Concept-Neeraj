import { Settings, ShieldAlert, LogOut, ChevronRight } from "lucide-react";

export default function Profile() {
  return (
    <div className="p-4 flex flex-col min-h-full pb-20">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-full bg-secondary border border-border flex items-center justify-center text-xl font-serif text-white">
          JB
        </div>
        <div>
          <h2 className="text-2xl font-serif text-white">James Bond</h2>
          <p className="text-sm text-primary">Member #847291</p>
        </div>
      </div>

      <div className="space-y-6">
        <section>
          <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 ml-2">Account</h3>
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <ProfileLink icon={<Settings />} label="Preferences" />
            <ProfileLink icon={<ShieldAlert />} label="Privacy & Security" border={false} />
          </div>
        </section>

        <section>
          <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 ml-2">Responsible Gaming</h3>
          <div className="bg-secondary border border-border rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <ShieldAlert className="w-16 h-16" />
            </div>
            <h4 className="text-white font-medium mb-1">Play Responsibly</h4>
            <p className="text-sm text-muted-foreground mb-4 max-w-[80%]">
              Set limits, take a break, or access support resources.
            </p>
            <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-medium">
              Manage Limits
            </button>
          </div>
        </section>

        <div className="pt-4 pb-8 flex flex-col items-center justify-center text-center opacity-50">
          <div className="w-12 h-12 rounded-full border-2 border-current flex items-center justify-center text-xl font-bold mb-2">
            21+
          </div>
          <p className="text-xs">Must be 21 or older to play.</p>
          <p className="text-xs mt-1">Problem Gambling Helpline: 1-800-GAMBLER</p>
        </div>
        
        <button className="w-full py-4 text-accent font-medium flex items-center justify-center gap-2 hover:bg-accent/10 rounded-xl transition-colors">
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
}

function ProfileLink({ icon, label, border = true }: { icon: React.ReactNode, label: string, border?: boolean }) {
  return (
    <div className={`flex items-center justify-between p-4 bg-transparent active:bg-secondary transition-colors ${border ? 'border-b border-border/50' : ''}`}>
      <div className="flex items-center gap-3">
        <div className="text-muted-foreground [&>svg]:w-5 [&>svg]:h-5">{icon}</div>
        <span className="text-white">{label}</span>
      </div>
      <ChevronRight className="w-5 h-5 text-muted-foreground" />
    </div>
  );
}
