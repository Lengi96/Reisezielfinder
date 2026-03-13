import type { PreferenceInput } from "@/lib/validation/preferences";

export interface NormalizedPreferences extends Omit<PreferenceInput, "continent" | "country"> {
  budgetPerNight: number;
  desiredRelaxationLevel: number;
  desiredActivityLevel: number;
  acceptsLongHaul: boolean;
  continent: PreferenceInput["continent"] | null;
  country: string | null;
}

export function normalizePreferences(input: PreferenceInput): NormalizedPreferences {
  const budgetPerNight = Math.round(input.budgetPerPerson / input.nights);
  const desiredRelaxationLevel = Math.round(input.relaxationActivityBalance / 20);
  const desiredActivityLevel = Math.round((100 - input.relaxationActivityBalance) / 20);
  const acceptsLongHaul = input.flightTolerance === "LONG" || input.longHaulOkay;

  return {
    ...input,
    budgetPerNight,
    desiredRelaxationLevel: Math.min(5, Math.max(1, desiredRelaxationLevel || 1)),
    desiredActivityLevel: Math.min(5, Math.max(1, desiredActivityLevel || 1)),
    acceptsLongHaul,
    continent: input.continent ?? null,
    country: input.country?.trim() || null,
  };
}
