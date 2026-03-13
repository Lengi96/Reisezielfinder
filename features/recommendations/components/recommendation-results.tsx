"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { DestinationCard } from "@/features/recommendations/components/destination-card";
import { ComparePanel } from "@/features/recommendations/components/compare-panel";
import type { RecommendationCard } from "@/features/recommendations/lib/types";

export function RecommendationResults({
  recommendations,
  comparedSlugs,
  onToggleCompare,
}: {
  recommendations: RecommendationCard[];
  comparedSlugs: string[];
  onToggleCompare: (slug: string) => void;
}) {
  const [compareOpen, setCompareOpen] = useState(false);
  const compareItems = useMemo(
    () => recommendations.filter((recommendation) => comparedSlugs.includes(recommendation.slug)),
    [comparedSlugs, recommendations],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-4xl font-semibold text-[color:var(--foreground)]">Top 3 destination recommendations</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[color:var(--muted-foreground)]">
            The shortlist is ranked deterministically first, then explained in natural language with grounded facts only.
          </p>
        </div>
        <Button variant="secondary" disabled={compareItems.length < 2} onClick={() => setCompareOpen(true)}>
          Compare {compareItems.length > 0 ? `${compareItems.length} selected` : "destinations"}
        </Button>
      </div>

      <div className="grid gap-6">
        {recommendations.map((recommendation) => (
          <DestinationCard
            key={recommendation.slug}
            recommendation={recommendation}
            compared={comparedSlugs.includes(recommendation.slug)}
            onToggleCompare={onToggleCompare}
          />
        ))}
      </div>

      <ComparePanel open={compareOpen} onOpenChange={setCompareOpen} recommendations={compareItems} />
    </div>
  );
}
