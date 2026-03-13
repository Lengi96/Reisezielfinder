"use client";

import type { PreferenceInput } from "@/lib/validation/preferences";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { climateLabels, continentLabels, flightDurationLabels, monthLabels, travelGroupLabels, travelStyleLabels, tripTypeLabels } from "@/lib/travel";
import { formatCurrency } from "@/lib/utils";

export function PreferenceSummary({ values }: { values: PreferenceInput }) {
  return (
    <Card className="glass sticky top-6 hidden rounded-[30px] xl:block">
      <CardHeader>
        <CardTitle className="text-2xl">Live preference summary</CardTitle>
        <p className="text-sm leading-6 text-[color:var(--muted-foreground)]">
          This is the structured prompt you are implicitly building, without having to remember every useful travel constraint yourself.
        </p>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
          <SummaryRow label="When" value={`${monthLabels[values.month]} • ${values.nights} nights`} />
          <SummaryRow label="Budget" value={formatCurrency(values.budgetPerPerson)} />
          <SummaryRow label="Style" value={travelStyleLabels[values.travelStyle]} />
          <SummaryRow label="Group" value={travelGroupLabels[values.travelGroup]} />
          <SummaryRow label="Climate" value={climateLabels[values.climatePreference]} />
          <SummaryRow label="Flight" value={flightDurationLabels[values.flightTolerance]} />
          <SummaryRow label="Region" value={values.country ?? (values.continent ? continentLabels[values.continent] : "Open")} />
        </div>
        <div className="space-y-2">
          <div className="text-xs uppercase tracking-[0.16em] text-[color:var(--muted-foreground)]">Trip modes</div>
          <div className="flex flex-wrap gap-2">
            {values.tripTypes.map((tripType) => (
              <Badge key={tripType} variant="accent">
                {tripTypeLabels[tripType]}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[20px] bg-white/70 p-4">
      <div className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">{label}</div>
      <div className="mt-2 text-sm font-semibold text-[color:var(--foreground)]">{value}</div>
    </div>
  );
}
