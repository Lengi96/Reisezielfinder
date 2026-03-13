import type {
  BudgetLevel,
  ClimateProfile,
  Continent,
  FlightDuration,
  Month,
  OvertourismLevel,
  SafetyLevel,
  TimezoneShiftLevel,
  TravelGroup,
  TravelStyle,
  TripType,
  VisaComplexity,
} from "@/lib/travel";

export interface DestinationHighlightRecord {
  title: string;
  description: string;
}

export interface DestinationTradeoffRecord {
  title: string;
  description: string;
  severity: number;
}

export interface DestinationRecord {
  id?: string;
  slug: string;
  name: string;
  country: string;
  continent: Continent;
  region: string;
  latitude: number;
  longitude: number;
  summary: string;
  budgetLevel: BudgetLevel;
  avgBudgetMin: number;
  avgBudgetMax: number;
  idealNightsMin: number;
  idealNightsMax: number;
  flightDurationFromGermany: FlightDuration;
  directFlightPossible: boolean;
  climateProfile: ClimateProfile;
  bestMonths: Month[];
  rainyMonths: Month[];
  travelStyles: TravelStyle[];
  tripTypes: TripType[];
  travelGroupFit: TravelGroup[];
  safetyLevel: SafetyLevel;
  visaComplexity: VisaComplexity;
  overtourismLevel: OvertourismLevel;
  requiresCar: boolean;
  nightlifeLevel: number;
  hikingLevel: number;
  beachLevel: number;
  cultureLevel: number;
  foodLevel: number;
  relaxationLevel: number;
  familyFriendliness: number;
  timezoneShiftLevel: TimezoneShiftLevel;
  euMember: boolean;
  notes?: string;
  highlights: DestinationHighlightRecord[];
  tradeoffs: DestinationTradeoffRecord[];
}
