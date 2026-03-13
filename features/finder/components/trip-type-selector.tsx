"use client";

import { ChoiceGrid, FieldCard } from "@/features/finder/components/control-primitives";

export function TripTypeSelector() {
  return (
    <FieldCard title="Trip type" description="Pick the modes that matter. The scoring engine will reward overlap, not generic popularity.">
      <ChoiceGrid
        name="tripTypes"
        multiple
        options={[
          { value: "BEACH", label: "Beach" },
          { value: "NATURE", label: "Nature" },
          { value: "CITY", label: "City" },
          { value: "ADVENTURE", label: "Adventure" },
          { value: "ROADTRIP", label: "Roadtrip" },
          { value: "CULTURE", label: "Culture" },
        ]}
      />
    </FieldCard>
  );
}
