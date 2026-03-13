import { NextResponse } from "next/server";

import { formatRecommendationCards } from "@/features/recommendations/lib/format-recommendations";
import type { RecommendationResponse } from "@/features/recommendations/lib/types";
import { getDestinations } from "@/lib/db/destination-repository";
import { persistRecommendationLog } from "@/lib/db/recommendation-log";
import { generateRecommendationNarratives } from "@/lib/llm/recommendation-explainer";
import { normalizePreferences } from "@/lib/normalization/preferences";
import { rankDestinations } from "@/lib/scoring/recommendation-engine";
import { preferenceSchema } from "@/lib/validation/preferences";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = preferenceSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid preference payload.",
          issues: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }

    const normalizedPreferences = normalizePreferences(parsed.data);
    const destinations = await getDestinations();
    const rankedCandidates = rankDestinations(destinations, normalizedPreferences);
    const topRanked = rankedCandidates.slice(0, 3);
    const { narratives, llmUsed } = await generateRecommendationNarratives(normalizedPreferences, rankedCandidates);
    const narrativeOrder = narratives
      .map((entry) => topRanked.find((candidate) => candidate.destination.slug === entry.slug))
      .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
    const orderedRanked = narrativeOrder.length === 3 ? narrativeOrder : topRanked;
    const recommendations = formatRecommendationCards(orderedRanked, narratives);

    const response: RecommendationResponse = {
      normalizedPreferences,
      recommendations,
      compareSet: recommendations,
      candidateCount: rankedCandidates.length,
      llmUsed,
    };

    await persistRecommendationLog(normalizedPreferences, response);

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to generate recommendations.",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
