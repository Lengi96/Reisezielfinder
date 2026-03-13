"use client";

import { useController, useFormContext } from "react-hook-form";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { PreferenceInput } from "@/lib/validation/preferences";

export function FieldBlock({
  label,
  hint,
  children,
}: {
  label: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <div className="space-y-1">
        <label className="text-sm font-semibold text-[color:var(--foreground)]">{label}</label>
        <p className="text-sm leading-6 text-[color:var(--muted-foreground)]">{hint}</p>
      </div>
      {children}
    </div>
  );
}

export function ChoiceGrid<T extends string>({
  name,
  options,
  multiple = false,
  columns = 3,
}: {
  name: keyof PreferenceInput;
  options: { value: T; label: string; description?: string }[];
  multiple?: boolean;
  columns?: 2 | 3;
}) {
  const { control } = useFormContext<PreferenceInput>();
  const { field } = useController({ control, name: name as never });
  const currentValue = field.value;

  const toggleValue = (value: T) => {
    if (multiple) {
      const next = new Set((currentValue ?? []) as T[]);
      if (next.has(value)) {
        next.delete(value);
      } else {
        next.add(value);
      }
      field.onChange([...next]);
      return;
    }

    field.onChange(value);
  };

  return (
    <div className={cn("grid gap-3", columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
      {options.map((option) => {
        const active = multiple
          ? Array.isArray(currentValue) && (currentValue as T[]).includes(option.value)
          : currentValue === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => toggleValue(option.value)}
            className={cn(
              "rounded-[22px] border px-4 py-3 text-left transition-all duration-200",
              active
                ? "border-[color:var(--accent-strong)] bg-[color:var(--accent-soft)] shadow-[0_10px_30px_rgba(15,86,110,0.08)]"
                : "border-[color:var(--border)] bg-white/70 hover:border-[color:var(--accent)] hover:bg-white",
            )}
          >
            <div className="text-sm font-semibold text-[color:var(--foreground)]">{option.label}</div>
            {option.description ? (
              <div className="mt-1 text-xs leading-5 text-[color:var(--muted-foreground)]">{option.description}</div>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function FieldCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="glass rounded-[30px]">
      <CardContent className="space-y-5 p-5 sm:p-6">
        <FieldBlock label={title} hint={description}>
          {children}
        </FieldBlock>
      </CardContent>
    </Card>
  );
}
