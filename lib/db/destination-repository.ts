import type { Destination, DestinationHighlight, DestinationTradeoff } from "@prisma/client";

import { destinationSeedCatalog } from "@/lib/data/destinations";
import type { DestinationRecord } from "@/lib/data/destinations/types";
import { prisma } from "@/lib/db/prisma";

type DestinationWithRelations = Destination & {
  highlights: DestinationHighlight[];
  tradeoffs: DestinationTradeoff[];
};

function mapDestination(destination: DestinationWithRelations): DestinationRecord {
  return {
    ...destination,
    notes: destination.notes ?? undefined,
    highlights: destination.highlights.map((item) => ({
      title: item.title,
      description: item.description,
    })),
    tradeoffs: destination.tradeoffs.map((item) => ({
      title: item.title,
      description: item.description,
      severity: item.severity,
    })),
  };
}

async function tryDatabaseDestinations() {
  if (!process.env.DATABASE_URL) {
    return null;
  }

  try {
    const destinations = await prisma.destination.findMany({
      include: {
        highlights: true,
        tradeoffs: true,
      },
      orderBy: {
        name: "asc",
      },
    });

    if (destinations.length === 0) {
      return null;
    }

    return destinations.map(mapDestination);
  } catch {
    return null;
  }
}

export async function getDestinations() {
  return (await tryDatabaseDestinations()) ?? destinationSeedCatalog;
}

export async function getDestinationBySlug(slug: string) {
  const destinations = await getDestinations();
  return destinations.find((destination) => destination.slug === slug) ?? null;
}
