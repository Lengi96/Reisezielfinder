"use client";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { RecommendationCard } from "@/features/recommendations/lib/types";
import { monthLabels, overtourismLabels, travelStyleLabels, visaComplexityLabels } from "@/lib/travel";
import { formatCurrency } from "@/lib/utils";

export function ComparePanel({
  open,
  onOpenChange,
  recommendations,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  recommendations: RecommendationCard[];
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[88vh] overflow-auto">
        <DialogHeader>
          <DialogTitle>Compare destinations</DialogTitle>
          <DialogDescription>
            Compare the shortlist on practical fit, not just headline appeal.
          </DialogDescription>
        </DialogHeader>
        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-2 text-left text-sm">
            <thead>
              <tr className="text-[color:var(--muted-foreground)]">
                <th className="px-3 py-2 font-medium">Category</th>
                {recommendations.map((item) => (
                  <th key={item.slug} className="px-3 py-2 font-semibold text-[color:var(--foreground)]">
                    {item.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Budget level", recommendations.map((item) => `${formatCurrency(item.estimatedBudgetRange.min)} - ${formatCurrency(item.estimatedBudgetRange.max)}`)],
                ["Best months", recommendations.map((item) => item.bestMonths.map((month) => monthLabels[month]).join(", "))],
                ["Trip duration fit", recommendations.map((item) => `${item.idealTripDuration.min}-${item.idealTripDuration.max} nights`)],
                ["Travel style fit", recommendations.map((item) => item.travelStyles.map((style) => travelStyleLabels[style]).join(", "))],
                ["Climate profile", recommendations.map((item) => item.climateProfile.toLowerCase())],
                ["Direct flight", recommendations.map((item) => (item.directFlightPossible ? "Often possible" : "Usually 1 stop"))],
                ["Overtourism", recommendations.map((item) => overtourismLabels[item.overtourismLevel])],
                ["Visa complexity", recommendations.map((item) => visaComplexityLabels[item.visaComplexity])],
                ["Activity strengths", recommendations.map((item) => {
                  const strengths = [
                    item.activityStrengths.beach >= 4 ? "Beach" : null,
                    item.activityStrengths.hiking >= 4 ? "Hiking" : null,
                    item.activityStrengths.culture >= 4 ? "Culture" : null,
                    item.activityStrengths.food >= 4 ? "Food" : null,
                  ].filter(Boolean);
                  return strengths.join(", ") || "Balanced";
                })],
              ].map(([label, values]) => (
                <tr key={label as string}>
                  <td className="rounded-l-2xl bg-[color:var(--surface)] px-3 py-3 font-medium text-[color:var(--foreground)]">{label}</td>
                  {(values as string[]).map((value, index) => (
                    <td key={`${label}-${recommendations[index]?.slug}`} className="bg-white/75 px-3 py-3 text-[color:var(--muted-foreground)] last:rounded-r-2xl">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DialogContent>
    </Dialog>
  );
}
