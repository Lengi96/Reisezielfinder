import type { DestinationRecord } from "@/lib/data/destinations/types";
import type { FlightDuration, VisaComplexity } from "@/lib/travel";

export function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export function scaleTripBudget(destination: DestinationRecord, nights: number) {
  const typicalNights = (destination.idealNightsMin + destination.idealNightsMax) / 2;
  const ratio = nights / typicalNights;

  return {
    min: Math.round(destination.avgBudgetMin * ratio),
    max: Math.round(destination.avgBudgetMax * ratio),
  };
}

export function proximityScore(value: number, min: number, max: number) {
  if (value >= min && value <= max) {
    return 1;
  }

  if (value < min) {
    return clamp(1 - (min - value) / min);
  }

  return clamp(1 - (value - max) / max);
}

export function flightPenalty(destinationFlight: FlightDuration, tolerance: FlightDuration, acceptsLongHaul: boolean) {
  const weight: Record<FlightDuration, number> = {
    SHORT: 1,
    MEDIUM: 2,
    LONG: 3,
  };

  if (destinationFlight === "LONG" && !acceptsLongHaul) {
    return 0;
  }

  const delta = weight[destinationFlight] - weight[tolerance];
  if (delta <= 0) {
    return 1;
  }

  return clamp(1 - delta * 0.38);
}

export function visaToleranceScore(destinationVisa: VisaComplexity, tolerance: VisaComplexity) {
  const weight: Record<VisaComplexity, number> = {
    EASY: 1,
    MODERATE: 2,
    COMPLEX: 3,
  };

  const delta = weight[destinationVisa] - weight[tolerance];
  if (delta <= 0) {
    return 1;
  }

  return clamp(1 - delta * 0.5);
}
