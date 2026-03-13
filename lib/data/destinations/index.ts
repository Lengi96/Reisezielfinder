import { africaDestinations } from "@/lib/data/destinations/africa";
import { americasDestinations } from "@/lib/data/destinations/americas";
import { cityAndNatureDestinations } from "@/lib/data/destinations/cities-nature";
import { coastalRouteDestinations } from "@/lib/data/destinations/coastal-routes";
import { mediterraneanIslandDestinations } from "@/lib/data/destinations/islands-east";
import { westernIslandDestinations } from "@/lib/data/destinations/islands-west";
import { southeastAsiaIslandDestinations } from "@/lib/data/destinations/southeast-asia-a";
import { southeastAsiaRegionalDestinations } from "@/lib/data/destinations/southeast-asia-b";
import { buildCountryOptions, getDestinationMapPoints, sortDestinations } from "@/lib/data/destinations/catalog";

export const destinationSeedCatalog = sortDestinations([
  ...westernIslandDestinations,
  ...mediterraneanIslandDestinations,
  ...coastalRouteDestinations,
  ...cityAndNatureDestinations,
  ...africaDestinations,
  ...southeastAsiaIslandDestinations,
  ...southeastAsiaRegionalDestinations,
  ...americasDestinations,
]);

export const destinationCountryOptions = buildCountryOptions(destinationSeedCatalog);
export const destinationMapPoints = getDestinationMapPoints(destinationSeedCatalog);
