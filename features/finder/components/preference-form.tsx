"use client";

import { FormProvider, type UseFormReturn } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { BudgetSlider } from "@/features/finder/components/budget-slider";
import { ClimateSelector } from "@/features/finder/components/climate-selector";
import { FlightToleranceSelector } from "@/features/finder/components/flight-tolerance-selector";
import { MapRegionSelector } from "@/features/finder/components/map-region-selector";
import { MonthSelector } from "@/features/finder/components/month-selector";
import { NightsSlider } from "@/features/finder/components/nights-slider";
import { RainySeasonSelector } from "@/features/finder/components/rainy-season-selector";
import { TravelGroupSelector } from "@/features/finder/components/travel-group-selector";
import { TravelStyleSelector } from "@/features/finder/components/travel-style-selector";
import { TripTypeSelector } from "@/features/finder/components/trip-type-selector";
import { AdvancedFiltersAccordion } from "@/features/finder/components/advanced-filters-accordion";
import type { DestinationMapPoint } from "@/lib/data/destinations/catalog";
import type { PreferenceInput } from "@/lib/validation/preferences";

export function PreferenceForm({
  form,
  onSubmit,
  countryOptions,
  mapPoints,
  isPending,
}: {
  form: UseFormReturn<PreferenceInput>;
  onSubmit: (values: PreferenceInput) => void;
  countryOptions: Record<string, string[]>;
  mapPoints: DestinationMapPoint[];
  isPending: boolean;
}) {
  return (
    <FormProvider {...form}>
      <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid gap-6 md:grid-cols-2">
          <MonthSelector />
          <NightsSlider />
          <BudgetSlider />
          <TravelStyleSelector />
          <TripTypeSelector />
          <TravelGroupSelector />
          <FlightToleranceSelector />
          <ClimateSelector />
          <div className="md:col-span-2">
            <RainySeasonSelector />
          </div>
        </div>

        <MapRegionSelector countryOptions={countryOptions} mapPoints={mapPoints} />
        <AdvancedFiltersAccordion />

        <div className="flex flex-col gap-3 rounded-[30px] border border-[color:var(--border)] bg-[color:var(--foreground)] p-5 text-[color:var(--accent-foreground)] sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="text-lg font-semibold">Generate 3 explainable destination recommendations</div>
            <p className="text-sm text-white/72">
              Deterministic scoring first. AI only writes the explanation layer afterward.
            </p>
          </div>
          <Button size="lg" type="submit" disabled={isPending} className="min-w-[220px] bg-white text-[color:var(--foreground)] hover:bg-white/90">
            {isPending ? "Scoring destinations..." : "Find my destinations"}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
