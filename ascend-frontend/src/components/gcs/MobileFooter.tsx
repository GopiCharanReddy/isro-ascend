import type { TelemetryData } from "@/hooks/useWebSocket";

interface MobileFooterProps {
  telemetry: TelemetryData;
}

export function MobileFooter({ telemetry }: MobileFooterProps) {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-xl border-t border-border p-3 grid grid-cols-3 gap-2 z-50">
      <div className="text-center">
        <p className="text-[8px] text-muted-foreground uppercase tracking-wider">Alt</p>
        <p className="text-sm font-mono text-gcs-sky tabular-nums">{telemetry.altitude.toFixed(1)}m</p>
      </div>
      <div className="text-center">
        <p className="text-[8px] text-muted-foreground uppercase tracking-wider">Bat</p>
        <p className="text-sm font-mono text-gcs-emerald tabular-nums">{telemetry.battery.toFixed(1)}V</p>
      </div>
      <div className="text-center">
        <p className="text-[8px] text-muted-foreground uppercase tracking-wider">Spd</p>
        <p className="text-sm font-mono text-foreground tabular-nums">{telemetry.speed.toFixed(1)}kph</p>
      </div>
    </div>
  );
}
