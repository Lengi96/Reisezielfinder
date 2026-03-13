import OpenAI from "openai";
import { zodResponseFormat } from "openai/helpers/zod";
import { z } from "zod";

import type { RankedDestination } from "@/lib/scoring/types";
import type { NormalizedPreferences } from "@/lib/normalization/preferences";
import { buildFallbackNarratives } from "@/features/recommendations/lib/format-recommendations";

const recommendationNarrativeSchema = z.object({
  recommendations: z
    .array(
      z.object({
        slug: z.string(),
        explanation: z.string().min(40).max(220),
        whyThisFits: z.array(z.string().min(12).max(140)).min(2).max(3),
        tradeoff: z.string().min(16).max(160),
      }),
    )
    .length(3),
});

type NarrativePayload = z.infer<typeof recommendationNarrativeSchema>["recommendations"];

function getClient() {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }

  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

export async function generateRecommendationNarratives(
  preferences: NormalizedPreferences,
  rankedCandidates: RankedDestination[],
) {
  const client = getClient();
  const topCandidates = rankedCandidates.slice(0, 6);

  if (!client) {
    return {
      llmUsed: false,
      narratives: buildFallbackNarratives(topCandidates.slice(0, 3)),
    };
  }

  try {
    const completion = await client.chat.completions.parse({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are writing concise destination explanations for a guided travel recommendation product. Use only the supplied facts. Do not invent new facts, budgets, weather claims, or destinations. Pick exactly 3 destinations from the candidate set and keep the output practical, specific, and grounded.",
        },
        {
          role: "user",
          content: JSON.stringify({
            preferences,
            candidates: topCandidates.map((candidate) => ({
              slug: candidate.destination.slug,
              name: candidate.destination.name,
              country: candidate.destination.country,
              summary: candidate.destination.summary,
              score: candidate.score,
              bestMonths: candidate.destination.bestMonths,
              rainyMonths: candidate.destination.rainyMonths,
              budgetRange: candidate.estimatedBudgetRange,
              idealNights: [candidate.destination.idealNightsMin, candidate.destination.idealNightsMax],
              directFlightPossible: candidate.destination.directFlightPossible,
              climateProfile: candidate.destination.climateProfile,
              tripTypes: candidate.destination.tripTypes,
              styles: candidate.destination.travelStyles,
              whyThisFits: candidate.whyThisFits,
              tradeoffs: candidate.destination.tradeoffs,
            })),
          }),
        },
      ],
      response_format: zodResponseFormat(recommendationNarrativeSchema, "destination_recommendations"),
    });

    const parsed = completion.choices[0]?.message.parsed;

    if (!parsed) {
      throw new Error("No parsed LLM response.");
    }

    const candidateMap = new Map(topCandidates.map((candidate) => [candidate.destination.slug, candidate]));
    const uniqueValidNarratives = parsed.recommendations.filter(
      (item, index, items) => candidateMap.has(item.slug) && items.findIndex((entry) => entry.slug === item.slug) === index,
    );

    if (uniqueValidNarratives.length !== 3) {
      throw new Error("LLM returned invalid recommendation slugs.");
    }

    return {
      llmUsed: true,
      narratives: uniqueValidNarratives as NarrativePayload,
    };
  } catch {
    return {
      llmUsed: false,
      narratives: buildFallbackNarratives(topCandidates.slice(0, 3)),
    };
  }
}
