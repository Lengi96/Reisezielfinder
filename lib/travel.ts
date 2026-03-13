export const monthValues = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
] as const;

export const continentValues = ["EUROPE", "AFRICA", "ASIA", "NORTH_AMERICA"] as const;
export const budgetLevelValues = ["LOW", "MID", "PREMIUM"] as const;
export const flightDurationValues = ["SHORT", "MEDIUM", "LONG"] as const;
export const climateProfileValues = ["MILD", "WARM", "HOT"] as const;
export const travelStyleValues = ["BACKPACKING", "MIXED", "COMFORT"] as const;
export const tripTypeValues = ["BEACH", "NATURE", "CITY", "ADVENTURE", "ROADTRIP", "CULTURE"] as const;
export const travelGroupValues = ["SOLO", "COUPLE", "FRIENDS"] as const;
export const safetyLevelValues = ["LOW", "MEDIUM", "HIGH"] as const;
export const visaComplexityValues = ["EASY", "MODERATE", "COMPLEX"] as const;
export const overtourismLevelValues = ["LOW", "MEDIUM", "HIGH"] as const;
export const timezoneShiftLevelValues = ["LOW", "MEDIUM", "HIGH"] as const;
export const travelIntensityValues = ["RELAXED", "BALANCED", "PACKED"] as const;
export const mobilityPreferenceValues = ["NO_CAR_PREFERRED", "RENTAL_CAR_OKAY"] as const;
export const rainySeasonPreferenceValues = ["YES", "NO", "NEUTRAL"] as const;

export type Month = (typeof monthValues)[number];
export type Continent = (typeof continentValues)[number];
export type BudgetLevel = (typeof budgetLevelValues)[number];
export type FlightDuration = (typeof flightDurationValues)[number];
export type ClimateProfile = (typeof climateProfileValues)[number];
export type TravelStyle = (typeof travelStyleValues)[number];
export type TripType = (typeof tripTypeValues)[number];
export type TravelGroup = (typeof travelGroupValues)[number];
export type SafetyLevel = (typeof safetyLevelValues)[number];
export type VisaComplexity = (typeof visaComplexityValues)[number];
export type OvertourismLevel = (typeof overtourismLevelValues)[number];
export type TimezoneShiftLevel = (typeof timezoneShiftLevelValues)[number];
export type TravelIntensity = (typeof travelIntensityValues)[number];
export type MobilityPreference = (typeof mobilityPreferenceValues)[number];
export type RainySeasonPreference = (typeof rainySeasonPreferenceValues)[number];

export const monthLabels: Record<Month, string> = {
  JAN: "Jan",
  FEB: "Feb",
  MAR: "Mar",
  APR: "Apr",
  MAY: "May",
  JUN: "Jun",
  JUL: "Jul",
  AUG: "Aug",
  SEP: "Sep",
  OCT: "Oct",
  NOV: "Nov",
  DEC: "Dec",
};

export const continentLabels: Record<Continent, string> = {
  EUROPE: "Europe",
  AFRICA: "Africa",
  ASIA: "Asia",
  NORTH_AMERICA: "North America",
};

export const travelStyleLabels: Record<TravelStyle, string> = {
  BACKPACKING: "Backpacking",
  MIXED: "Mixed",
  COMFORT: "Comfort / hotel",
};

export const tripTypeLabels: Record<TripType, string> = {
  BEACH: "Beach",
  NATURE: "Nature",
  CITY: "City",
  ADVENTURE: "Adventure",
  ROADTRIP: "Roadtrip",
  CULTURE: "Culture",
};

export const travelGroupLabels: Record<TravelGroup, string> = {
  SOLO: "Solo",
  COUPLE: "Couple",
  FRIENDS: "Friends",
};

export const flightDurationLabels: Record<FlightDuration, string> = {
  SHORT: "Short-haul",
  MEDIUM: "Medium-haul",
  LONG: "Long-haul",
};

export const climateLabels: Record<ClimateProfile, string> = {
  MILD: "Mild",
  WARM: "Warm",
  HOT: "Hot",
};

export const budgetLevelLabels: Record<BudgetLevel, string> = {
  LOW: "Value",
  MID: "Balanced",
  PREMIUM: "Premium",
};

export const visaComplexityLabels: Record<VisaComplexity, string> = {
  EASY: "Easy",
  MODERATE: "Moderate",
  COMPLEX: "Complex",
};

export const overtourismLabels: Record<OvertourismLevel, string> = {
  LOW: "Low",
  MEDIUM: "Moderate",
  HIGH: "High",
};

export const timezoneShiftLabels: Record<TimezoneShiftLevel, string> = {
  LOW: "Low",
  MEDIUM: "Moderate",
  HIGH: "High",
};

export const travelIntensityLabels: Record<TravelIntensity, string> = {
  RELAXED: "Relaxed",
  BALANCED: "Balanced",
  PACKED: "Packed",
};

export const mobilityLabels: Record<MobilityPreference, string> = {
  NO_CAR_PREFERRED: "No car preferred",
  RENTAL_CAR_OKAY: "Rental car okay",
};

export const rainySeasonLabels: Record<RainySeasonPreference, string> = {
  YES: "Avoid rainy season",
  NO: "Rain is okay",
  NEUTRAL: "Neutral",
};

export const flightDurationHours: Record<FlightDuration, number> = {
  SHORT: 4,
  MEDIUM: 8,
  LONG: 12,
};
