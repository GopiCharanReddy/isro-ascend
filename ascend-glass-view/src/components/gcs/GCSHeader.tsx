import { useState, useEffect } from "react";
import { Navigation, Activity, ShieldCheck, Clock } from "lucide-react";

interface GCSHeaderProps {
  isArmed: boolean;
  connected: boolean;
}

export function GCSHeader({ isArmed, connected }: GCSHeaderProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-12 border-b border-border bg-background flex items-center justify-between px-4 lg:px-6 sticky top-0 z-50">
      <div className="flex items-center gap-4 lg:gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
            <Navigation size={14} className="text-primary-foreground fill-current" />
          </div>
          <h1 className="text-sm font-bold tracking-tighter text-foreground">ASCEND GCS</h1>
        </div>

        <div className="h-4 w-px bg-border" />

        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gcs-emerald opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-gcs-emerald" />
          </span>
          <span className="text-[10px] font-bold tracking-widest text-gcs-emerald uppercase animate-live-pulse">
            Live
          </span>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <div className="h-4 w-px bg-border" />
          <span className="text-[10px] font-mono text-muted-foreground tracking-wider">Team ID: 10265</span>
        </div>
      </div>

      <div className="flex items-center gap-4 lg:gap-8 font-mono text-[11px] text-muted-foreground">
        <div className="hidden lg:flex items-center gap-2">
          <Activity size={14} />
          <span>40.7128° N</span>
          <span>74.0060° W</span>
        </div>

        <div className="flex items-center gap-2">
          <ShieldCheck size={14} className={isArmed ? "text-gcs-emerald" : "text-gcs-amber"} />
          <span className={isArmed ? "text-gcs-emerald" : "text-gcs-amber"}>
            {isArmed ? "ARMED" : "DISARMED"}
          </span>
        </div>

        <div className="flex items-center gap-2 text-foreground/60">
          <Clock size={14} />
          <span className="tabular-nums">{time.toLocaleTimeString([], { hour12: false })}</span>
        </div>
      </div>
    </header>
  );
}
