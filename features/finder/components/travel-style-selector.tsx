"use client";

import { ChoiceGrid, FieldCard } from "@/features/finder/components/control-primitives";

export function TravelStyleSelector() {
  return (
    <FieldCard title="Travel style" description="Tell the engine whether you want scrappier value, a mixed setup, or a comfort-first stay.">
      <ChoiceGrid
        name="travelStyle"
        options={[
          { value: "BACKPACKING", label: "Backpacking", description: "Lean budget, more flexibility, less polish." },
          { value: "MIXED", label: "Mixed", description: "Comfort where it matters, activity where it counts." },
          { value: "COMFORT", label: "Comfort / hotel", description: "More service, smoother logistics, stronger stay quality." },
        ]}
      />
    </FieldCard>
  );
}
