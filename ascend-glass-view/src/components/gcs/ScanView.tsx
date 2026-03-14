import { Navigation } from "lucide-react";
import { GCSCard } from "./GCSCard";

export function ScanView() {
  return (
    <GCSCard className="h-56 lg:h-64 relative bg-background/80 border-border">
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
        <div className="p-1.5 bg-card rounded border border-border">
          <Navigation size={14} className="text-gcs-sky" />
        </div>
        <span className="gcs-label text-muted-foreground">Scan View</span>
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Radar ping */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-24 h-24 lg:w-32 lg:h-32 border border-gcs-sky/20 rounded-full animate-pulse flex items-center justify-center">
          <div className="w-12 h-12 lg:w-16 lg:h-16 border border-gcs-sky/40 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-gcs-sky rounded-full" />
          </div>
        </div>
      </div>

      {/* Scan progress */}
      <div className="absolute bottom-4 right-4">
        <span className="text-[10px] font-mono text-gcs-sky/60">SCANNING...</span>
      </div>
    </GCSCard>
  );
}
