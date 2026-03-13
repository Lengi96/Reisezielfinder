"use client";

import { useController, useFormContext } from "react-hook-form";

import { Slider } from "@/components/ui/slider";
import { FieldCard } from "@/features/finder/components/control-primitives";
import { formatCurrency } from "@/lib/utils";
import type { PreferenceInput } from "@/lib/validation/preferences";

export function BudgetSlider() {
  const { control } = useFormContext<PreferenceInput>();
  const { field } = useController({ control, name: "budgetPerPerson" });

  return (
    <FieldCard title="Budget per person" description="Use a realistic all-in trip budget from Germany, not just hotel spend.">
      <div className="space-y-4">
        <div className="flex items-end justify-between">
          <div className="text-3xl font-semibold text-[color:var(--foreground)]">{formatCurrency(field.value)}</div>
          <div className="text-sm text-[color:var(--muted-foreground)]">Approximate total budget</div>
        </div>
        <Slider min={400} max={4500} step={50} value={[field.value]} onValueChange={(value) => field.onChange(value[0])} />
        <div className="flex justify-between text-xs text-[color:var(--muted-foreground)]">
          <span>Value</span>
          <span>Premium long-haul</span>
        </div>
      </div>
    </FieldCard>
  );
}
