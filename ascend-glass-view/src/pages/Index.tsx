import { Zap, Wind, Navigation } from "lucide-react";
import { GCSHeader } from "@/components/gcs/GCSHeader";
import { VideoPlayer } from "@/components/gcs/VideoPlayer";
import { ScanView } from "@/components/gcs/ScanView";
import { StatCard } from "@/components/gcs/StatCard";
import { CircularGauge } from "@/components/gcs/CircularGauge";
import { MissionIntelligence } from "@/components/gcs/MissionIntelligence";
import { MobileFooter } from "@/components/gcs/MobileFooter";
import { GCSCard } from "@/components/gcs/GCSCard";
import { useSimulatedTelemetry } from "@/hooks/useWebSocket";

const Index = () => {
  const { data: telemetry, connected } = useSimulatedTelemetry();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <GCSHeader isArmed={telemetry.isArmed} connected={connected} />

      <main className="p-3 lg:p-6 grid grid-cols-1 lg:grid-cols-5 gap-3 lg:gap-5 max-w-[1920px] mx-auto pb-20 lg:pb-6">
        {/* Left Column: Video & Scan (60%) */}
        <div className="lg:col-span-3 space-y-3 lg:space-y-5">
          <VideoPlayer pitch={telemetry.pitch} roll={telemetry.roll} />
          <ScanView />
        </div>

        {/* Middle Column: Quick Stats (20%) */}
        <div className="lg:col-span-1 flex flex-col gap-3 lg:gap-5">
          <StatCard
            label="Altitude (LiDAR)"
            value={telemetry.altitude.toFixed(1)}
            unit="m"
            icon={Zap}
            color="sky"
          />
          <StatCard
            label="Ground Speed"
            value={telemetry.speed.toFixed(1)}
            unit="km/h"
            icon={Wind}
            color="emerald"
          />
          <StatCard
            label="Dist. From Home"
            value={telemetry.distance.toFixed(0)}
            unit="m"
            icon={Navigation}
            color="default"
          />
          <GCSCard className="p-4 flex-1 flex flex-col justify-center items-center gap-4 gcs-glass-hover">
            <CircularGauge
              value={telemetry.areaScanned}
              label="Area Scanned"
              color="hsl(var(--gcs-sky))"
            />
            <div className="w-full h-px bg-border" />
            <div className="text-center">
              <p className="gcs-label mb-1">Optical Flow</p>
              <p className="text-xs font-mono text-gcs-emerald">STABLE</p>
            </div>
          </GCSCard>
        </div>

        {/* Right Column: Mission Intelligence (20%) */}
        <div className="lg:col-span-1">
          <MissionIntelligence telemetry={telemetry} />
        </div>
      </main>

      <MobileFooter telemetry={telemetry} />
    </div>
  );
};

export default Index;
