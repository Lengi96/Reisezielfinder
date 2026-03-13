import { prisma } from "@/lib/db/prisma";
import type { RecommendationResponse } from "@/features/recommendations/lib/types";
import type { NormalizedPreferences } from "@/lib/normalization/preferences";

export async function persistRecommendationLog(
  normalizedPreferences: NormalizedPreferences,
  response: RecommendationResponse,
) {
  if (!process.env.DATABASE_URL) {
    return;
  }

  try {
    await prisma.recommendationLog.create({
      data: {
        normalizedPreferences: JSON.parse(JSON.stringify(normalizedPreferences)),
        responseSnapshot: JSON.parse(JSON.stringify(response)),
      },
    });
  } catch {
    // Logging should never break the recommendation flow.
  }
}
