import type { DestinationRecord } from "@/lib/data/destinations/types";

export interface ScoreBreakdown {
  budget: number;
  season: number;
  duration: number;
  style: number;
  activities: number;
  flight: number;
  complexity: number;
  total: number;
}

export interface RankedDestination {
  destination: DestinationRecord;
  score: number;
  breakdown: ScoreBreakdown;
  whyThisFits: string[];
  estimatedBudgetRange: {
    min: number;
    max: number;
  };
  durationLabel: string;
  matchingTripTypes: string[];
  primaryTradeoff: string;
}
