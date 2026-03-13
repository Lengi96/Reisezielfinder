import { ArrowDownRight, Orbit, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="shell relative overflow-hidden pt-8 sm:pt-14">
      <div className="absolute inset-x-0 top-8 -z-10 h-80 rounded-[48px] bg-[radial-gradient(circle_at_top_left,rgba(250,213,146,0.58),transparent_36%),radial-gradient(circle_at_right,rgba(22,112,139,0.24),transparent_32%)]" />
      <div className="grid gap-10 py-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:py-18">
        <div className="space-y-6">
          <Badge variant="accent" className="gap-2 px-4 py-1.5 text-sm">
            <Sparkles className="size-4" />
            Guided preference-to-destination engine
          </Badge>
          <div className="space-y-5">
            <h1 className="max-w-4xl text-5xl leading-[0.96] tracking-tight text-[color:var(--foreground)] sm:text-6xl lg:text-7xl">
              AI Assisted
              <br />
              Preference-to-Destination
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-[color:var(--muted-foreground)] sm:text-xl">
              A guided travel finder that turns vague intent into structured preferences, deterministic scoring, and exactly three explainable destination recommendations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#finder">
                Start the guided finder
                <ArrowDownRight className="size-4" />
              </a>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <a href="#results">See how the results look</a>
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["Structured capture", "Month, budget, style, flight effort, climate, group, and optional logistics are modeled directly."],
              ["Deterministic scoring", "Budget, season, duration, style, activity, flight fit, and complexity are scored before any LLM call."],
              ["Transparent output", "Every recommendation shows why it fits, where it trades off, and how the score was built."],
            ].map(([title, copy]) => (
              <div key={title} className="rounded-[24px] border border-[color:var(--border)] bg-white/55 p-4">
                <div className="text-sm font-semibold text-[color:var(--foreground)]">{title}</div>
                <p className="mt-2 text-sm leading-6 text-[color:var(--muted-foreground)]">{copy}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-[40px] border border-[color:var(--border)] p-6 shadow-[0_30px_70px_rgba(12,32,48,0.12)]">
          <div className="flex items-center gap-3 text-sm font-semibold text-[color:var(--accent-strong)]">
            <Orbit className="size-4" />
            Why this feels different from a generic travel chatbot
          </div>
          <div className="mt-6 space-y-4">
            {[
              "The UI prompts for details most users forget to include in a freeform AI request.",
              "Region selection stays visual and lightweight instead of becoming a giant destination taxonomy.",
              "Results expose score breakdowns, tradeoffs, and compare mode so the logic stays inspectable.",
            ].map((item, index) => (
              <div key={item} className="flex gap-4 rounded-[22px] bg-white/70 p-4">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[color:var(--accent-soft)] text-sm font-semibold text-[color:var(--accent-strong)]">
                  0{index + 1}
                </div>
                <p className="text-sm leading-6 text-[color:var(--foreground)]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
