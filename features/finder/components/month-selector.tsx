"use client";

import { monthLabels, monthValues } from "@/lib/travel";
import { ChoiceGrid, FieldCard } from "@/features/finder/components/control-primitives";

export function MonthSelector() {
  return (
    <FieldCard title="Travel month" description="Seasonality shapes weather, price, and crowding more than people usually expect.">
      <ChoiceGrid
        name="month"
        options={monthValues.map((month) => ({ value: month, label: monthLabels[month] }))}
        columns={3}
      />
    </FieldCard>
  );
}
