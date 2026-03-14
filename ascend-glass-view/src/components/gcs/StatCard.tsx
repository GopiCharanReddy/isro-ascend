import { type LucideIcon } from "lucide-react";
import { GCSCard } from "./GCSCard";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  unit: string;
  icon: LucideIcon;
  color: "sky" | "emerald" | "amber" | "default";
}

const colorMap = {
  sky: "text-gcs-sky",
  emerald: "text-gcs-emerald",
  amber: "text-gcs-amber",
  default: "text-foreground",
};

export function StatCard({ label, value, unit, icon: Icon, color }: StatCardProps) {
  return (
    <GCSCard className="p-4 flex flex-col justify-between min-h-[120px] gcs-glass-hover">
      <div className="flex justify-between items-start">
        <span className="gcs-label">{label}</span>
        <Icon size={16} className="text-muted-foreground/50" />
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className={cn("text-2xl lg:text-3xl gcs-value", colorMap[color])}>{value}</span>
        <span className="text-xs text-muted-foreground font-medium">{unit}</span>
      </div>
    </GCSCard>
  );
}
