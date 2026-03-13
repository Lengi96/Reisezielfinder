import { formatPercent } from "@/lib/utils";
import type { ScoreBreakdown } from "@/lib/scoring/types";

const dimensionMaxima = {
  budget: 25,
  season: 20,
  duration: 15,
  style: 15,
  activities: 10,
  flight: 10,
  complexity: 5,
} as const;

export function ScoreBreakdown({ breakdown }: { breakdown: ScoreBreakdown }) {
  return (
    <div className="space-y-3">
      {Object.entries(dimensionMaxima).map(([dimension, max]) => {
        const value = breakdown[dimension as keyof typeof dimensionMaxima];
        const width = Math.round((value / max) * 100);

        return (
          <div key={dimension} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">
              <span>{dimension}</span>
              <span>{value}/{max}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[color:var(--surface-strong)]">
              <div className="h-full rounded-full bg-[color:var(--accent-strong)]" style={{ width: formatPercent(width) }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
