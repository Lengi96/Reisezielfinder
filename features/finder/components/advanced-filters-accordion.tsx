"use client";

import { useController, useFormContext } from "react-hook-form";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Slider } from "@/components/ui/slider";
import { ChoiceGrid } from "@/features/finder/components/control-primitives";
import { cn } from "@/lib/utils";
import type { PreferenceInput } from "@/lib/validation/preferences";

function BooleanPill({
  label,
  name,
}: {
  label: string;
  name: keyof PreferenceInput;
}) {
  const { control } = useFormContext<PreferenceInput>();
  const { field } = useController({ control, name: name as never });

  return (
    <button
      type="button"
      onClick={() => field.onChange(!field.value)}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
        field.value
          ? "bg-[color:var(--accent-strong)] text-[color:var(--accent-foreground)]"
          : "bg-white/80 text-[color:var(--muted-foreground)] ring-1 ring-[color:var(--border)] hover:bg-white",
      )}
    >
      {label}
    </button>
  );
}

export function AdvancedFiltersAccordion() {
  const { control } = useFormContext<PreferenceInput>();
  const relaxationBalance = useController({ control, name: "relaxationActivityBalance" }).field;

  return (
    <div className="rounded-[30px] border border-[color:var(--border)] bg-white/65 px-5 py-4">
      <Accordion type="single" collapsible>
        <AccordionItem value="advanced" className="border-none">
          <AccordionTrigger className="py-2 text-base">Optional preferences and logistics</AccordionTrigger>
          <AccordionContent className="space-y-8 pt-4">
            <div className="space-y-4">
              <div className="text-sm font-semibold text-[color:var(--foreground)]">Trip constraints</div>
              <div className="flex flex-wrap gap-2">
                <BooleanPill name="directFlightPreferred" label="Direct flight preferred" />
                <BooleanPill name="longHaulOkay" label="Long-haul okay" />
                <BooleanPill name="foodImportant" label="Food matters" />
                <BooleanPill name="nightlifeImportant" label="Nightlife matters" />
                <BooleanPill name="outdoorImportant" label="Outdoor / hiking important" />
                <BooleanPill name="avoidOvertourism" label="Avoid over-tourism" />
                <BooleanPill name="euPreferred" label="EU preferred" />
                <BooleanPill name="lowTimezoneShiftPreferred" label="Low time-zone shift preferred" />
                <BooleanPill name="familyFriendlyQuietPreferred" label="Family-friendly / quiet" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-[color:var(--foreground)]">Relaxation vs activity</div>
                  <p className="text-sm text-[color:var(--muted-foreground)]">Dial the trip from deep exhale to packed movement.</p>
                </div>
                <div className="text-sm font-semibold text-[color:var(--foreground)]">{relaxationBalance.value}</div>
              </div>
              <Slider
                min={0}
                max={100}
                step={5}
                value={[relaxationBalance.value]}
                onValueChange={(value) => relaxationBalance.onChange(value[0])}
              />
              <div className="flex justify-between text-xs text-[color:var(--muted-foreground)]">
                <span>Mostly activity</span>
                <span>Mostly relaxation</span>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="space-y-3">
                <div className="text-sm font-semibold text-[color:var(--foreground)]">Visa complexity tolerance</div>
                <ChoiceGrid
                  name="visaComplexityTolerance"
                  columns={2}
                  options={[
                    { value: "EASY", label: "Easy" },
                    { value: "MODERATE", label: "Moderate" },
                    { value: "COMPLEX", label: "Complex" },
                  ]}
                />
              </div>
              <div className="space-y-3">
                <div className="text-sm font-semibold text-[color:var(--foreground)]">Mobility on-site</div>
                <ChoiceGrid
                  name="mobilityPreference"
                  columns={2}
                  options={[
                    { value: "NO_CAR_PREFERRED", label: "No car preferred" },
                    { value: "RENTAL_CAR_OKAY", label: "Rental car okay" },
                  ]}
                />
              </div>
              <div className="space-y-3">
                <div className="text-sm font-semibold text-[color:var(--foreground)]">Travel intensity</div>
                <ChoiceGrid
                  name="travelIntensity"
                  columns={2}
                  options={[
                    { value: "RELAXED", label: "Relaxed" },
                    { value: "BALANCED", label: "Balanced" },
                    { value: "PACKED", label: "Packed" },
                  ]}
                />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
