import { cn } from "@/lib/utils";

interface GCSCardProps {
  children: React.ReactNode;
  className?: string;
}

export function GCSCard({ children, className }: GCSCardProps) {
  return (
    <div className={cn("gcs-glass rounded-lg overflow-hidden", className)}>
      {children}
    </div>
  );
}
