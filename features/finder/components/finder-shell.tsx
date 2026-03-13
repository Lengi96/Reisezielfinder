"use client";

import { startTransition, useDeferredValue, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

import { PreferenceForm } from "@/features/finder/components/preference-form";
import { PreferenceSummary } from "@/features/finder/components/preference-summary";
import { loadPersistedPreferences, usePreferencePersistence } from "@/features/finder/hooks/use-preference-persistence";
import { EmptyState } from "@/features/recommendations/components/empty-state";
import { LoadingState } from "@/features/recommendations/components/loading-state";
import { RecommendationResults } from "@/features/recommendations/components/recommendation-results";
import type { RecommendationResponse } from "@/features/recommendations/lib/types";
import type { DestinationMapPoint } from "@/lib/data/destinations/catalog";
import { defaultPreferences, preferenceSchema, type PreferenceInput } from "@/lib/validation/preferences";

const loadingMessages = [
  "Normalizing your preferences and removing obvious mismatches.",
  "Scoring season fit, budget realism, flight effort, and activity overlap.",
  "Writing concise grounded explanations for the final shortlist.",
];

export function FinderShell({
  countryOptions,
  mapPoints,
}: {
  countryOptions: Record<string, string[]>;
  mapPoints: DestinationMapPoint[];
}) {
  const form = useForm<PreferenceInput>({
    defaultValues: defaultPreferences,
    mode: "onSubmit",
  });
  const deferredValues = useDeferredValue(form.watch());
  const [response, setResponse] = useState<RecommendationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [compareSelection, setCompareSelection] = useState<string[]>([]);
  const [loadingIndex, setLoadingIndex] = useState(0);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const persisted = loadPersistedPreferences();
    if (persisted) {
      const parsed = preferenceSchema.safeParse(persisted);
      if (parsed.success) {
        form.reset(parsed.data);
      }
    }
  }, [form]);

  usePreferencePersistence(form);

  useEffect(() => {
    if (!isPending) {
      return;
    }

    const interval = window.setInterval(() => {
      setLoadingIndex((value) => (value + 1) % loadingMessages.length);
    }, 1400);

    return () => window.clearInterval(interval);
  }, [isPending]);

  async function onSubmit(values: PreferenceInput) {
    setError(null);
    setIsPending(true);
    setLoadingIndex(0);

    try {
      const result = await fetch("/api/recommendations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!result.ok) {
        const payload = (await result.json()) as { error?: string };
        throw new Error(payload.error ?? "Request failed.");
      }

      const payload = (await result.json()) as RecommendationResponse;

      startTransition(() => {
        setResponse(payload);
        setCompareSelection([]);
      });

      window.requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unknown error");
    } finally {
      setIsPending(false);
    }
  }

  function toggleCompare(slug: string) {
    startTransition(() => {
      setCompareSelection((current) => {
        if (current.includes(slug)) {
          return current.filter((item) => item !== slug);
        }

        if (current.length === 3) {
          return [...current.slice(1), slug];
        }

        return [...current, slug];
      });
    });
  }

  return (
    <section id="finder" className="shell grid gap-8 py-8 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start">
      <div className="space-y-8">
        <div className="space-y-3">
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">Guided finder</div>
          <h2 className="text-4xl font-semibold text-[color:var(--foreground)] sm:text-5xl">Specify the travel details freeform prompting usually misses.</h2>
          <p className="max-w-3xl text-base leading-7 text-[color:var(--muted-foreground)] sm:text-lg">
            Instead of asking for a destination in one vague sentence, this flow captures the constraints and preferences that actually change recommendation quality.
          </p>
        </div>

        <PreferenceForm form={form} onSubmit={onSubmit} countryOptions={countryOptions} mapPoints={mapPoints} isPending={isPending} />

        <div id="results" ref={resultsRef} className="space-y-4">
          {isPending ? <LoadingState message={loadingMessages[loadingIndex]} /> : null}
          {!isPending && error ? (
            <div className="rounded-[28px] border border-rose-200 bg-rose-50 p-5 text-sm text-rose-900">
              Recommendation request failed: {error}
            </div>
          ) : null}
          {!isPending && !response && !error ? <EmptyState /> : null}
          {!isPending && response ? (
            <RecommendationResults recommendations={response.recommendations} comparedSlugs={compareSelection} onToggleCompare={toggleCompare} />
          ) : null}
        </div>
      </div>

      <PreferenceSummary values={deferredValues} />
    </section>
  );
}
