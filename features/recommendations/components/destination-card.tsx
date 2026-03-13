import Link from "next/link";
import { CheckCircle2, MapPinned, Plane, Scale, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScoreBreakdown } from "@/features/recommendations/components/score-breakdown";
import type { RecommendationCard } from "@/features/recommendations/lib/types";
import { formatCurrency } from "@/lib/utils";
import { monthLabels, visaComplexityLabels } from "@/lib/travel";

export function DestinationCard({
  recommendation,
  compared,
  onToggleCompare,
}: {
  recommendation: RecommendationCard;
  compared: boolean;
  onToggleCompare: (slug: string) => void;
}) {
  return (
    <Card className="glass h-full rounded-[32px]">
      <CardHeader className="gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="accent">{recommendation.matchScore}/100 match</Badge>
              {recommendation.directFlightPossible ? <Badge variant="outline">Direct possible</Badge> : null}
            </div>
            <CardTitle className="mt-4 text-3xl">{recommendation.name}</CardTitle>
            <p className="mt-2 flex items-center gap-2 text-sm text-[color:var(--muted-foreground)]">
              <MapPinned className="size-4" />
              {recommendation.country} • {recommendation.region}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onToggleCompare(recommendation.slug)}
            className="rounded-full border border-[color:var(--border)] p-2 text-[color:var(--muted-foreground)] transition hover:bg-white/80 hover:text-[color:var(--foreground)]"
          >
            <Scale className="size-4" />
          </button>
        </div>
        <p className="text-sm leading-7 text-[color:var(--foreground)]">{recommendation.explanation}</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {recommendation.keyTags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-[22px] bg-white/70 p-4">
            <div className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">Budget range</div>
            <div className="mt-2 text-lg font-semibold">{formatCurrency(recommendation.estimatedBudgetRange.min)} - {formatCurrency(recommendation.estimatedBudgetRange.max)}</div>
          </div>
          <div className="rounded-[22px] bg-white/70 p-4">
            <div className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">Ideal duration</div>
            <div className="mt-2 text-lg font-semibold">
              {recommendation.idealTripDuration.min} - {recommendation.idealTripDuration.max} nights
            </div>
            <div className="mt-1 text-sm text-[color:var(--muted-foreground)]">{recommendation.idealTripDuration.label}</div>
          </div>
        </div>

        <div className="space-y-3 rounded-[24px] bg-white/70 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[color:var(--foreground)]">
            <Sparkles className="size-4 text-[color:var(--accent-strong)]" />
            Why this fits
          </div>
          <ul className="space-y-2 text-sm leading-6 text-[color:var(--muted-foreground)]">
            {recommendation.whyThisFits.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-[color:var(--accent-strong)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-3 rounded-[24px] bg-white/70 p-4">
            <div className="text-sm font-semibold text-[color:var(--foreground)]">Score breakdown</div>
            <ScoreBreakdown breakdown={recommendation.scoreBreakdown} />
          </div>
          <div className="space-y-4 rounded-[24px] bg-white/70 p-4">
            <div>
              <div className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">Best months</div>
              <div className="mt-2 text-sm font-medium text-[color:var(--foreground)]">
                {recommendation.bestMonths.map((month) => monthLabels[month]).join(", ")}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">
                <Plane className="size-3.5" />
                Tradeoff
              </div>
              <div className="mt-2 text-sm leading-6 text-[color:var(--foreground)]">{recommendation.tradeoff}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">Visa complexity</div>
              <div className="mt-2 text-sm text-[color:var(--foreground)]">{visaComplexityLabels[recommendation.visaComplexity]}</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button variant={compared ? "primary" : "secondary"} onClick={() => onToggleCompare(recommendation.slug)}>
            {compared ? "Added to compare" : "Compare"}
          </Button>
          <Button variant="ghost" asChild>
            <Link href={`/destinations/${recommendation.slug}`}>View destination details</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
