import type { RankedDestination, ScoreBreakdown } from "@/lib/scoring/types";
import type { Continent, Month, TravelStyle } from "@/lib/travel";
import type { NormalizedPreferences } from "@/lib/normalization/preferences";

export interface RecommendationCard {
  slug: string;
  name: string;
  country: string;
  region: string;
  continent: Continent;
  summary: string;
  matchScore: number;
  explanation: string;
  whyThisFits: string[];
  tradeoff: string;
  estimatedBudgetRange: {
    min: number;
    max: number;
  };
  bestMonths: Month[];
  idealTripDuration: {
    min: number;
    max: number;
    label: string;
  };
  keyTags: string[];
  travelStyles: TravelStyle[];
  directFlightPossible: boolean;
  climateProfile: RankedDestination["destination"]["climateProfile"];
  overtourismLevel: RankedDestination["destination"]["overtourismLevel"];
  visaComplexity: RankedDestination["destination"]["visaComplexity"];
  timezoneShiftLevel: RankedDestination["destination"]["timezoneShiftLevel"];
  activityStrengths: {
    beach: number;
    hiking: number;
    culture: number;
    food: number;
    nightlife: number;
    relaxation: number;
    family: number;
  };
  scoreBreakdown: ScoreBreakdown;
}

export interface RecommendationResponse {
  normalizedPreferences: NormalizedPreferences;
  recommendations: RecommendationCard[];
  compareSet: RecommendationCard[];
  candidateCount: number;
  llmUsed: boolean;
}
