import { Target, Battery, Wifi } from "lucide-react";
import { motion } from "framer-motion";
import { GCSCard } from "./GCSCard";
import type { TelemetryData } from "@/hooks/useWebSocket";

interface MissionIntelligenceProps {
  telemetry: TelemetryData;
}

export function MissionIntelligence({ telemetry }: MissionIntelligenceProps) {
  return (
    <GCSCard className="flex flex-col h-full">
      <div className="p-4 border-b border-border flex items-center gap-2">
        <Target size={16} className="text-gcs-amber" />
        <h2 className="text-[10px] font-bold uppercase tracking-widest text-foreground">
          Mission Intelligence
        </h2>
      </div>

      <div className="p-4 space-y-5 flex-1">
        {/* Target Matching */}
        <div className="space-y-3">
          <div className="flex justify-between gcs-label">
            <span>Target Ref</span>
            <span>Live Match</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="aspect-square bg-card rounded border border-border overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=200"
                alt="Target reference"
                className="w-full h-full object-cover grayscale"
              />
            </div>
            <div className="aspect-square bg-card rounded border border-gcs-amber/50 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=200"
                alt="Current match"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-2 border-gcs-amber/60 animate-pulse rounded" />
            </div>
          </div>
          <div className="pt-1">
            <div className="flex justify-between items-center mb-1.5">
              <span className="gcs-label">Confidence</span>
              <span className="text-xs font-mono text-gcs-amber tabular-nums">
                {telemetry.confidence.toFixed(0)}%
              </span>
            </div>
            <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${telemetry.confidence}%` }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                className="h-full bg-gcs-amber rounded-full"
              />
            </div>
          </div>
        </div>

        <div className="h-px bg-border" />

        {/* Battery Health */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Battery size={16} className="text-gcs-emerald" />
              <span className="gcs-label">Power Systems</span>
            </div>
            <span className="text-xs font-mono text-foreground tabular-nums">
              {telemetry.battery.toFixed(1)}V
            </span>
          </div>

          {/* Battery bar */}
          <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${((telemetry.battery - 9) / 3.6) * 100}%` }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className={`h-full rounded-full ${telemetry.battery > 10.5 ? "bg-gcs-emerald" : telemetry.battery > 9.8 ? "bg-gcs-amber" : "bg-destructive"}`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-muted/30 p-3 rounded border border-border">
              <p className="text-[8px] text-muted-foreground uppercase font-bold mb-1 tracking-wider">Cell Temp</p>
              <p className="text-sm font-mono text-foreground/80 tabular-nums">32.4°C</p>
            </div>
            <div className="bg-muted/30 p-3 rounded border border-border">
              <p className="text-[8px] text-muted-foreground uppercase font-bold mb-1 tracking-wider">Cycles</p>
              <p className="text-sm font-mono text-foreground/80 tabular-nums">142</p>
            </div>
          </div>

          <button className="w-full py-2.5 bg-foreground/90 hover:bg-foreground text-background text-[10px] font-bold uppercase tracking-widest rounded transition-colors flex items-center justify-center gap-2">
            <Wifi size={14} />
            Download Telemetry Log
          </button>
        </div>
      </div>
    </GCSCard>
  );
}
