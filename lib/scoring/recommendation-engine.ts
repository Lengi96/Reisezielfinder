import type { DestinationRecord } from "@/lib/data/destinations/types";
import { tripTypeLabels } from "@/lib/travel";
import type { NormalizedPreferences } from "@/lib/normalization/preferences";
import { clamp, flightPenalty, proximityScore, scaleTripBudget, visaToleranceScore } from "@/lib/scoring/helpers";
import type { RankedDestination, ScoreBreakdown } from "@/lib/scoring/types";

function climateScore(destination: DestinationRecord, preferences: NormalizedPreferences) {
  const climateOrder = { MILD: 1, WARM: 2, HOT: 3 } as const;
  const delta = Math.abs(climateOrder[destination.climateProfile] - climateOrder[preferences.climatePreference]);
  return delta === 0 ? 1 : delta === 1 ? 0.7 : 0.25;
}

function styleScore(destination: DestinationRecord, preferences: NormalizedPreferences) {
  const styleFit = destination.travelStyles.includes(preferences.travelStyle)
    ? 1
    : destination.travelStyles.includes("MIXED")
      ? 0.72
      : 0.38;

  const groupFit = destination.travelGroupFit.includes(preferences.travelGroup) ? 1 : 0.55;
  const relaxationFit = 1 - Math.abs(destination.relaxationLevel - preferences.desiredRelaxationLevel) / 5;
  const intensityFit =
    preferences.travelIntensity === "RELAXED"
      ? clamp(destination.relaxationLevel / 5)
      : preferences.travelIntensity === "PACKED"
        ? clamp((destination.hikingLevel + destination.cultureLevel + destination.beachLevel) / 15)
        : 0.85;

  return clamp(styleFit * 0.5 + groupFit * 0.2 + relaxationFit * 0.2 + intensityFit * 0.1);
}

function activityScore(destination: DestinationRecord, preferences: NormalizedPreferences) {
  const tripTypeHits = preferences.tripTypes.filter((type) => destination.tripTypes.includes(type)).length;
  const overlapScore = tripTypeHits / preferences.tripTypes.length;

  const foodFit = preferences.foodImportant ? destination.foodLevel / 5 : 0.7;
  const nightlifeFit = preferences.nightlifeImportant ? destination.nightlifeLevel / 5 : 0.7;
  const outdoorFit = preferences.outdoorImportant ? Math.max(destination.hikingLevel, destination.beachLevel) / 5 : 0.7;

  return clamp(overlapScore * 0.55 + foodFit * 0.15 + nightlifeFit * 0.1 + outdoorFit * 0.2);
}

function flightScore(destination: DestinationRecord, preferences: NormalizedPreferences) {
  const toleranceFit = flightPenalty(
    destination.flightDurationFromGermany,
    preferences.flightTolerance,
    preferences.acceptsLongHaul,
  );
  const directFit = preferences.directFlightPreferred ? (destination.directFlightPossible ? 1 : 0.35) : 0.9;
  const timezoneFit = preferences.lowTimezoneShiftPreferred
    ? destination.timezoneShiftLevel === "LOW"
      ? 1
      : destination.timezoneShiftLevel === "MEDIUM"
        ? 0.55
        : 0.15
    : 0.85;

  return clamp(toleranceFit * 0.55 + directFit * 0.25 + timezoneFit * 0.2);
}

function complexityScore(destination: DestinationRecord, preferences: NormalizedPreferences) {
  const visaFit = visaToleranceScore(destination.visaComplexity, preferences.visaComplexityTolerance);
  const euFit = preferences.euPreferred ? (destination.euMember ? 1 : 0.35) : 0.85;
  const carFit =
    preferences.mobilityPreference === "NO_CAR_PREFERRED"
      ? destination.requiresCar
        ? 0.3
        : 1
      : 1;
  const crowdFit = preferences.avoidOvertourism
    ? destination.overtourismLevel === "LOW"
      ? 1
      : destination.overtourismLevel === "MEDIUM"
        ? 0.6
        : 0.2
    : 0.85;
  const familyQuietFit = preferences.familyFriendlyQuietPreferred
    ? clamp((destination.familyFriendliness + (5 - destination.nightlifeLevel)) / 10)
    : 0.85;

  return clamp(visaFit * 0.25 + euFit * 0.2 + carFit * 0.2 + crowdFit * 0.2 + familyQuietFit * 0.15);
}

function seasonScore(destination: DestinationRecord, preferences: NormalizedPreferences) {
  const inBestMonth = destination.bestMonths.includes(preferences.month) ? 1 : 0.45;
  const rainyPenalty =
    preferences.rainySeasonPreference === "YES" && destination.rainyMonths.includes(preferences.month)
      ? 0.15
      : preferences.rainySeasonPreference === "NO" && destination.rainyMonths.includes(preferences.month)
        ? 0.55
        : 1;

  return clamp(inBestMonth * 0.6 + climateScore(destination, preferences) * 0.25 + rainyPenalty * 0.15);
}

function budgetScore(destination: DestinationRecord, preferences: NormalizedPreferences) {
  const scaledBudget = scaleTripBudget(destination, preferences.nights);
  return {
    scaledBudget,
    score: proximityScore(preferences.budgetPerPerson, scaledBudget.min, Math.round(scaledBudget.max * 1.08)),
  };
}

function shouldHardFilter(destination: DestinationRecord, preferences: NormalizedPreferences) {
  const { score: budgetFit, scaledBudget } = budgetScore(destination, preferences);

  if (preferences.country && destination.country !== preferences.country) {
    return true;
  }

  if (preferences.continent && destination.continent !== preferences.continent) {
    return true;
  }

  if (preferences.budgetPerPerson < scaledBudget.min * 0.58) {
    return true;
  }

  if (
    preferences.rainySeasonPreference === "YES" &&
    destination.rainyMonths.includes(preferences.month) &&
    !destination.bestMonths.includes(preferences.month)
  ) {
    return true;
  }

  if (preferences.flightTolerance === "SHORT" && destination.flightDurationFromGermany === "LONG" && !preferences.acceptsLongHaul) {
    return true;
  }

  if (budgetFit < 0.2) {
    return true;
  }

  return false;
}

function buildWhyThisFits(destination: DestinationRecord, preferences: NormalizedPreferences, breakdown: ScoreBreakdown) {
  const bullets: string[] = [];

  if (breakdown.season >= 15) {
    bullets.push(`Good ${preferences.month.toLowerCase()} season fit with ${destination.climateProfile.toLowerCase()}-leaning weather.`);
  }

  if (breakdown.budget >= 18) {
    bullets.push(`Your ${preferences.budgetPerPerson} EUR budget fits the expected range for ${preferences.nights} nights.`);
  }

  const matchedTripTypes = preferences.tripTypes.filter((type) => destination.tripTypes.includes(type));
  if (matchedTripTypes.length > 0) {
    bullets.push(`Strong overlap on ${matchedTripTypes.map((type) => tripTypeLabels[type].toLowerCase()).join(" and ")}.`); 
  }

  if (preferences.foodImportant && destination.foodLevel >= 4) {
    bullets.push("Food quality is a real strength here.");
  }

  if (preferences.outdoorImportant && destination.hikingLevel >= 4) {
    bullets.push("Outdoor and hiking potential is above average for this shortlist.");
  }

  if (preferences.directFlightPreferred && destination.directFlightPossible) {
    bullets.push("Direct flight access keeps the trip simpler from Germany.");
  }

  return bullets.slice(0, 3);
}

function durationLabel(destination: DestinationRecord, nights: number) {
  if (nights >= destination.idealNightsMin && nights <= destination.idealNightsMax) {
    return "Ideal for your trip length";
  }

  if (Math.abs(destination.idealNightsMin - nights) <= 1 || Math.abs(destination.idealNightsMax - nights) <= 1) {
    return "Works with a slight pace adjustment";
  }

  return "Possible, but not the cleanest duration match";
}

function rankDestination(destination: DestinationRecord, preferences: NormalizedPreferences): RankedDestination {
  const budget = budgetScore(destination, preferences);
  const season = seasonScore(destination, preferences);
  const duration = proximityScore(preferences.nights, destination.idealNightsMin, destination.idealNightsMax);
  const style = styleScore(destination, preferences);
  const activities = activityScore(destination, preferences);
  const flight = flightScore(destination, preferences);
  const complexity = complexityScore(destination, preferences);

  const breakdown: ScoreBreakdown = {
    budget: Math.round(budget.score * 25),
    season: Math.round(season * 20),
    duration: Math.round(duration * 15),
    style: Math.round(style * 15),
    activities: Math.round(activities * 10),
    flight: Math.round(flight * 10),
    complexity: Math.round(complexity * 5),
    total: 0,
  };

  breakdown.total =
    breakdown.budget +
    breakdown.season +
    breakdown.duration +
    breakdown.style +
    breakdown.activities +
    breakdown.flight +
    breakdown.complexity;

  return {
    destination,
    score: breakdown.total,
    breakdown,
    whyThisFits: buildWhyThisFits(destination, preferences, breakdown),
    estimatedBudgetRange: budget.scaledBudget,
    durationLabel: durationLabel(destination, preferences.nights),
    matchingTripTypes: preferences.tripTypes
      .filter((type) => destination.tripTypes.includes(type))
      .map((type) => tripTypeLabels[type]),
    primaryTradeoff: destination.tradeoffs.toSorted((left, right) => right.severity - left.severity)[0]?.description ?? destination.notes ?? "",
  };
}

function scopeDestinations(destinations: DestinationRecord[], preferences: NormalizedPreferences) {
  const countryMatches = preferences.country
    ? destinations.filter((destination) => destination.country === preferences.country)
    : [];

  if (countryMatches.length >= 3) {
    return countryMatches;
  }

  const continentMatches = preferences.continent
    ? destinations.filter((destination) => destination.continent === preferences.continent)
    : [];

  if (continentMatches.length >= 3) {
    return continentMatches;
  }

  return destinations;
}

export function rankDestinations(destinations: DestinationRecord[], preferences: NormalizedPreferences) {
  const scopedDestinations = scopeDestinations(destinations, preferences);
  const hardFiltered = scopedDestinations.filter((destination) => !shouldHardFilter(destination, preferences));
  const rankingPool = hardFiltered.length >= 3 ? hardFiltered : scopedDestinations;

  return rankingPool
    .map((destination) => rankDestination(destination, preferences))
    .toSorted((left, right) => right.score - left.score)
    .slice(0, 6);
}

export function selectTopRecommendations(destinations: DestinationRecord[], preferences: NormalizedPreferences) {
  return rankDestinations(destinations, preferences).slice(0, 3);
}
