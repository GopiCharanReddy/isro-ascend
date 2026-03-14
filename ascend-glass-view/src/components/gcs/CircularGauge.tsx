interface CircularGaugeProps {
  value: number;
  max?: number;
  label: string;
  color?: string;
}

export function CircularGauge({ value, max = 100, label, color = "hsl(var(--gcs-sky))" }: CircularGaugeProps) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / max) * circumference;

  return (
    <div className="relative flex flex-col items-center">
      <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 96 96">
        <circle
          cx="48" cy="48" r={radius}
          stroke="hsl(var(--border))"
          strokeWidth="6"
          fill="transparent"
        />
        <circle
          cx="48" cy="48" r={radius}
          stroke={color}
          strokeWidth="6"
          fill="transparent"
          strokeDasharray={circumference}
          style={{
            strokeDashoffset: offset,
            transition: "stroke-dashoffset 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-mono font-bold text-foreground leading-none tabular-nums">
          {Math.round(value)}%
        </span>
        <span className="text-[8px] uppercase text-muted-foreground mt-1 tracking-widest">{label}</span>
      </div>
    </div>
  );
}
