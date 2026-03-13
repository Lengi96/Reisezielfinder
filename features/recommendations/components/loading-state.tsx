import { Compass, Sparkles } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function LoadingState({ message }: { message: string }) {
  return (
    <Card className="glass rounded-[32px]">
      <CardContent className="flex flex-col items-center gap-5 p-8 text-center">
        <div className="relative flex size-16 items-center justify-center rounded-full bg-[color:var(--accent-soft)] text-[color:var(--accent-strong)]">
          <Compass className="size-7 animate-[spin_10s_linear_infinite]" />
          <Sparkles className="absolute -right-1 -top-1 size-4" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold text-[color:var(--foreground)]">Finding the best-fit shortlist</h3>
          <p className="max-w-xl text-sm leading-6 text-[color:var(--muted-foreground)]">{message}</p>
        </div>
      </CardContent>
    </Card>
  );
}
