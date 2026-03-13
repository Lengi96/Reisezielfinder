import { Compass } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function EmptyState() {
  return (
    <Card className="glass rounded-[32px]">
      <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-[color:var(--accent-soft)] text-[color:var(--accent-strong)]">
          <Compass className="size-7" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold text-[color:var(--foreground)]">Guided results will appear here</h3>
          <p className="max-w-xl text-sm leading-6 text-[color:var(--muted-foreground)]">
            The form is intentionally structured so the engine can reason about season, budget, flight effort, and tradeoffs before any AI explanation is written.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
