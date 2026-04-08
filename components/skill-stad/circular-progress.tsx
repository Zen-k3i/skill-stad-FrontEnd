import { cn } from "@/lib/utils";

type CircularProgressProps = {
  value: number;
  label: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
  trackClassName?: string;
  indicatorClassName?: string;
};

export function CircularProgress({
  value,
  label,
  size = 88,
  strokeWidth = 8,
  className,
  trackClassName,
  indicatorClassName,
}: CircularProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (clamped / 100) * c;

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      role="img"
      aria-label={`${label}: ${clamped}%`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden
        className="-rotate-90"
      >
        <circle
          className={cn("fill-none text-muted", trackClassName)}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          cx={size / 2}
          cy={size / 2}
          r={r}
        />
        <circle
          className={cn("fill-none text-primary transition-[stroke-dashoffset]", indicatorClassName)}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          cx={size / 2}
          cy={size / 2}
          r={r}
        />
      </svg>
      <span className="text-foreground absolute text-lg font-semibold tabular-nums">
        {clamped}%
      </span>
    </div>
  );
}
