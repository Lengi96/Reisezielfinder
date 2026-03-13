"use client";

import { ChoiceGrid, FieldCard } from "@/features/finder/components/control-primitives";

export function FlightToleranceSelector() {
  return (
    <FieldCard title="Flight tolerance" description="A strong destination is still a weak recommendation if the travel effort is wrong for this trip.">
      <ChoiceGrid
        name="flightTolerance"
        options={[
          { value: "SHORT", label: "Short", description: "Keep it close." },
          { value: "MEDIUM", label: "Medium", description: "Europe-plus is fine." },
          { value: "LONG", label: "Long", description: "Long-haul is on the table." },
        ]}
      />
    </FieldCard>
  );
}
