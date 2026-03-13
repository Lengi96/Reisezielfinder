"use client";

import { ChoiceGrid, FieldCard } from "@/features/finder/components/control-primitives";

export function TravelGroupSelector() {
  return (
    <FieldCard title="Travel group" description="Some destinations feel easier for solo travel, some shine more for couples or shared-friend trips.">
      <ChoiceGrid
        name="travelGroup"
        options={[
          { value: "SOLO", label: "Solo" },
          { value: "COUPLE", label: "Couple" },
          { value: "FRIENDS", label: "Friends" },
        ]}
      />
    </FieldCard>
  );
}
