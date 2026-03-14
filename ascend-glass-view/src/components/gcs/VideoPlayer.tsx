import { useRef } from "react";
import { GCSCard } from "./GCSCard";

interface VideoPlayerProps {
  pitch: number;
  roll: number;
}

export function VideoPlayer({ pitch, roll }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <GCSCard className="p-1 bg-background border-border">
      <div className="relative w-full aspect-video bg-background rounded-lg overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover opacity-80"
          poster="https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=1200"
        />

        {/* HUD Overlay */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          {/* Crosshair */}
          <div className="relative w-36 h-36 lg:w-48 lg:h-48 border border-gcs-emerald/20 rounded-full">
            <div className="absolute top-1/2 left-0 w-6 lg:w-8 h-px bg-gcs-emerald/50" />
            <div className="absolute top-1/2 right-0 w-6 lg:w-8 h-px bg-gcs-emerald/50" />
            <div className="absolute top-0 left-1/2 w-px h-6 lg:h-8 bg-gcs-emerald/50" />
            <div className="absolute bottom-0 left-1/2 w-px h-6 lg:h-8 bg-gcs-emerald/50" />
            {/* Center dot */}
            <div className="absolute top-1/2 left-1/2 w-1 h-1 -translate-x-1/2 -translate-y-1/2 bg-gcs-emerald rounded-full" />
          </div>

          {/* Pitch Ladder */}
          <div className="absolute left-6 lg:left-10 top-1/2 -translate-y-1/2 space-y-6 lg:space-y-8">
            {[20, 10, 0, -10, -20].map((v) => (
              <div key={v} className="flex items-center gap-2">
                <span className="text-[9px] lg:text-[10px] font-mono text-gcs-emerald/50 tabular-nums w-5 text-right">
                  {v}
                </span>
                <div className={`h-px bg-gcs-emerald/30 ${v === 0 ? "w-8 lg:w-12" : "w-4 lg:w-6"}`} />
              </div>
            ))}
          </div>

          {/* Roll indicator */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
            <span className="text-[9px] font-mono text-gcs-emerald/60 tabular-nums">
              R {roll.toFixed(1)}°
            </span>
          </div>

          {/* Pitch readout */}
          <div className="absolute right-6 lg:right-10 top-1/2 -translate-y-1/2">
            <span className="text-[9px] font-mono text-gcs-emerald/60 tabular-nums">
              P {pitch.toFixed(1)}°
            </span>
          </div>
        </div>

        {/* Bottom info bar */}
        <div className="absolute bottom-3 left-3 flex gap-2">
          <div className="px-2 py-1 bg-background/60 backdrop-blur-md border border-foreground/10 rounded text-[10px] font-mono text-foreground/80">
            4K · 60FPS · 12.4 Mbps
          </div>
        </div>

        <div className="absolute bottom-3 right-3">
          <div className="px-2 py-1 bg-background/60 backdrop-blur-md border border-foreground/10 rounded text-[10px] font-mono text-gcs-emerald">
            REC ●
          </div>
        </div>
      </div>
    </GCSCard>
  );
}
