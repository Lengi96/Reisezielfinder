"use client";

import { useController, useFormContext } from "react-hook-form";

import { Slider } from "@/components/ui/slider";
import { FieldCard } from "@/features/finder/components/control-primitives";
import type { PreferenceInput } from "@/lib/validation/preferences";

export function NightsSlider() {
  const { control } = useFormContext<PreferenceInput>();
  const { field } = useController({ control, name: "nights" });

  return (
    <FieldCard title="Number of nights" description="Trip length matters because some destinations work best as a compact break, others need breathing room.">
      <div className="space-y-4">
        <div className="flex items-end justify-between">
          <div className="text-3xl font-semibold text-[color:var(--foreground)]">{field.value} nights</div>
          <div className="text-sm text-[color:var(--muted-foreground)]">3 to 14 nights</div>
        </div>
        <Slider min={3} max={14} step={1} value={[field.value]} onValueChange={(value) => field.onChange(value[0])} />
      </div>
    </FieldCard>
  );
}
