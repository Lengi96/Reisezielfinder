import type { RecommendationCard } from "@/features/recommendations/lib/types";
import type { RankedDestination } from "@/lib/scoring/types";
import { budgetLevelLabels, climateLabels, monthLabels, travelStyleLabels, tripTypeLabels } from "@/lib/travel";

interface NarrativeEntry {
  slug: string;
  explanation: string;
  whyThisFits: string[];
  tradeoff: string;
}

export function formatRecommendationCards(
  ranked: RankedDestination[],
  narratives: NarrativeEntry[],
): RecommendationCard[] {
  const narrativeMap = new Map(narratives.map((item) => [item.slug, item]));

  return ranked.map(({ destination, breakdown, score, whyThisFits, estimatedBudgetRange, durationLabel, matchingTripTypes, primaryTradeoff }) => {
    const narrative = narrativeMap.get(destination.slug);

    const keyTags = [
      ...matchingTripTypes,
      climateLabels[destination.climateProfile],
      budgetLevelLabels[destination.budgetLevel],
      destination.directFlightPossible ? "Direct possible" : "1 stop likely",
    ].slice(0, 5);

    return {
      slug: destination.slug,
      name: destination.name,
      country: destination.country,
      region: destination.region,
      continent: destination.continent,
      summary: destination.summary,
      matchScore: score,
      explanation:
        narrative?.explanation ??
        `${destination.name} fits because it lines up with your ${matchingTripTypes.join(", ").toLowerCase()} priorities and keeps the trip logic coherent.`,
      whyThisFits: narrative?.whyThisFits ?? whyThisFits,
      tradeoff: narrative?.tradeoff ?? primaryTradeoff,
      estimatedBudgetRange,
      bestMonths: destination.bestMonths,
      idealTripDuration: {
        min: destination.idealNightsMin,
        max: destination.idealNightsMax,
        label: durationLabel,
      },
      keyTags,
      travelStyles: destination.travelStyles,
      directFlightPossible: destination.directFlightPossible,
      climateProfile: destination.climateProfile,
      overtourismLevel: destination.overtourismLevel,
      visaComplexity: destination.visaComplexity,
      timezoneShiftLevel: destination.timezoneShiftLevel,
      activityStrengths: {
        beach: destination.beachLevel,
        hiking: destination.hikingLevel,
        culture: destination.cultureLevel,
        food: destination.foodLevel,
        nightlife: destination.nightlifeLevel,
        relaxation: destination.relaxationLevel,
        family: destination.familyFriendliness,
      },
      scoreBreakdown: breakdown,
    };
  });
}

export function buildFallbackNarratives(ranked: RankedDestination[]) {
  return ranked.map(({ destination, whyThisFits, primaryTradeoff, matchingTripTypes }) => ({
    slug: destination.slug,
    explanation: `${destination.name} is a strong match for a ${matchingTripTypes.join(" + ").toLowerCase()}-leaning trip, with ${
      destination.directFlightPossible ? "simpler direct-flight potential" : "enough upside to justify the extra transfer"
    }.`,
    whyThisFits: whyThisFits.length > 0 ? whyThisFits : [`Best months: ${destination.bestMonths.map((month) => monthLabels[month]).join(", ")}.`],
    tradeoff: primaryTradeoff,
  }));
}

export function getDestinationDetailHighlights(destination: RecommendationCard) {
  return [
    `Best months: ${destination.bestMonths.map((month) => monthLabels[month]).join(", ")}`,
    `Travel styles: ${destination.travelStyles.map((style) => travelStyleLabels[style]).join(", ")}`,
    `Strongest trip types: ${destination.keyTags.filter((tag) => Object.values(tripTypeLabels).includes(tag as never)).join(", ") || "Mixed fit"}`,
  ];
}
