"use client";

import { ChoiceGrid, FieldCard } from "@/features/finder/components/control-primitives";

export function ClimateSelector() {
  return (
    <FieldCard title="Climate preference" description="This prevents vague prompts like “somewhere nice” from hiding whether you actually want mild or hot days.">
      <ChoiceGrid
        name="climatePreference"
        options={[
          { value: "MILD", label: "Mild" },
          { value: "WARM", label: "Warm" },
          { value: "HOT", label: "Hot" },
        ]}
      />
    </FieldCard>
  );
}
