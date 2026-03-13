"use client";

import dynamic from "next/dynamic";
import { useController, useFormContext } from "react-hook-form";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { DestinationMapPoint } from "@/lib/data/destinations/catalog";
import { continentLabels, continentValues } from "@/lib/travel";
import { cn } from "@/lib/utils";
import type { PreferenceInput } from "@/lib/validation/preferences";

const LazyDestinationMap = dynamic(
  () => import("@/features/finder/components/destination-map").then((module) => module.DestinationMap),
  { ssr: false },
);

export function MapRegionSelector({
  countryOptions,
  mapPoints,
}: {
  countryOptions: Record<string, string[]>;
  mapPoints: DestinationMapPoint[];
}) {
  const { control } = useFormContext<PreferenceInput>();
  const continentField = useController({ control, name: "continent" }).field;
  const countryField = useController({ control, name: "country" }).field;

  const filteredPoints = mapPoints.filter((point) => {
    if (continentField.value && point.continent !== continentField.value) {
      return false;
    }

    if (countryField.value && point.country !== countryField.value) {
      return false;
    }

    return true;
  });

  return (
    <Card className="glass rounded-[32px]">
      <CardContent className="space-y-6 p-5 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-lg font-semibold text-[color:var(--foreground)]">Map region selector</div>
            <p className="text-sm leading-6 text-[color:var(--muted-foreground)]">
              Keep your search broad by continent, or narrow it to a country if you already know the rough part of the world.
            </p>
          </div>
          <Badge variant="accent">{filteredPoints.length} visible destinations</Badge>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              continentField.value
                ? "bg-white/70 text-[color:var(--muted-foreground)] hover:bg-white"
                : "bg-[color:var(--accent-strong)] text-[color:var(--accent-foreground)]",
            )}
            onClick={() => {
              continentField.onChange(undefined);
              countryField.onChange(undefined);
            }}
          >
            Anywhere
          </button>
          {continentValues.map((continent) => {
            const active = continentField.value === continent;
            return (
              <button
                key={continent}
                type="button"
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  active
                    ? "bg-[color:var(--accent-strong)] text-[color:var(--accent-foreground)]"
                    : "bg-white/70 text-[color:var(--muted-foreground)] hover:bg-white",
                )}
                onClick={() => {
                  continentField.onChange(active ? undefined : continent);
                  countryField.onChange(undefined);
                }}
              >
                {continentLabels[continent]}
              </button>
            );
          })}
        </div>

        {continentField.value ? (
          <div className="space-y-2">
            <label htmlFor="country-select" className="text-sm font-semibold text-[color:var(--foreground)]">
              Optional country
            </label>
            <select
              id="country-select"
              className="h-12 w-full rounded-2xl border border-[color:var(--border)] bg-white/80 px-4 text-sm text-[color:var(--foreground)] outline-none transition focus:border-[color:var(--accent)]"
              value={countryField.value ?? ""}
              onChange={(event) => countryField.onChange(event.target.value || undefined)}
            >
              <option value="">All countries in {continentLabels[continentField.value]}</option>
              {(countryOptions[continentField.value] ?? []).map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <div className="overflow-hidden rounded-[24px] border border-[color:var(--border)]">
          <LazyDestinationMap points={filteredPoints.length > 0 ? filteredPoints : mapPoints} activeCountry={countryField.value ?? null} onCountrySelect={(country) => countryField.onChange(country ?? undefined)} />
        </div>
      </CardContent>
    </Card>
  );
}
