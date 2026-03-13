"use client";

import { ChoiceGrid, FieldCard } from "@/features/finder/components/control-primitives";

export function RainySeasonSelector() {
  return (
    <FieldCard title="Avoid rainy season?" description="This acts as approximate travel guidance, not a weather guarantee, but it helps eliminate obvious mismatches.">
      <ChoiceGrid
        name="rainySeasonPreference"
        options={[
          { value: "YES", label: "Yes" },
          { value: "NEUTRAL", label: "Neutral" },
          { value: "NO", label: "No" },
        ]}
      />
    </FieldCard>
  );
}
