import type { DestinationRecord } from "@/lib/data/destinations/types";

export interface DestinationMapPoint {
  slug: string;
  name: string;
  country: string;
  continent: DestinationRecord["continent"];
  latitude: number;
  longitude: number;
  climateProfile: DestinationRecord["climateProfile"];
  bestMonths: DestinationRecord["bestMonths"];
}

export function sortDestinations(destinations: DestinationRecord[]) {
  return [...destinations].sort((left, right) => left.name.localeCompare(right.name));
}

export function buildCountryOptions(destinations: DestinationRecord[]) {
  const grouped = new Map<string, Set<string>>();

  for (const destination of destinations) {
    if (!grouped.has(destination.continent)) {
      grouped.set(destination.continent, new Set());
    }

    grouped.get(destination.continent)?.add(destination.country);
  }

  return Object.fromEntries(
    [...grouped.entries()].map(([continent, countries]) => [
      continent,
      [...countries].sort((left, right) => left.localeCompare(right)),
    ]),
  ) as Record<DestinationRecord["continent"], string[]>;
}

export function getDestinationMapPoints(destinations: DestinationRecord[]) {
  return destinations.map<DestinationMapPoint>((destination) => ({
    slug: destination.slug,
    name: destination.name,
    country: destination.country,
    continent: destination.continent,
    latitude: destination.latitude,
    longitude: destination.longitude,
    climateProfile: destination.climateProfile,
    bestMonths: destination.bestMonths,
  }));
}
