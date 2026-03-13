import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LocationPreview } from "@/components/sections/location-preview";
import { getDestinationBySlug } from "@/lib/db/destination-repository";
import { climateLabels, monthLabels, travelStyleLabels, tripTypeLabels, visaComplexityLabels } from "@/lib/travel";
import { formatCurrency } from "@/lib/utils";

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  return (
    <main className="shell space-y-8 py-8 sm:py-12">
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="accent">{destination.country}</Badge>
        <Badge variant="outline">{climateLabels[destination.climateProfile]}</Badge>
        <Badge variant="outline">{visaComplexityLabels[destination.visaComplexity]}</Badge>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <div className="space-y-4">
            <Link href="/" className="text-sm font-semibold text-[color:var(--accent-strong)]">
              Back to the finder
            </Link>
            <h1 className="text-5xl font-semibold text-[color:var(--foreground)] sm:text-6xl">{destination.name}</h1>
            <p className="max-w-3xl text-lg leading-8 text-[color:var(--muted-foreground)]">{destination.summary}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="glass rounded-[28px]">
              <CardContent className="space-y-3 p-5">
                <div className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">Estimated budget</div>
                <div className="text-2xl font-semibold text-[color:var(--foreground)]">
                  {formatCurrency(destination.avgBudgetMin)} - {formatCurrency(destination.avgBudgetMax)}
                </div>
                <p className="text-sm text-[color:var(--muted-foreground)]">Typical range for the destination’s natural trip length.</p>
              </CardContent>
            </Card>
            <Card className="glass rounded-[28px]">
              <CardContent className="space-y-3 p-5">
                <div className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">Best months</div>
                <div className="text-2xl font-semibold text-[color:var(--foreground)]">
                  {destination.bestMonths.map((month) => monthLabels[month]).join(", ")}
                </div>
                <p className="text-sm text-[color:var(--muted-foreground)]">
                  Ideal for {destination.idealNightsMin}-{destination.idealNightsMax} nights.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="glass rounded-[32px]">
            <CardContent className="space-y-5 p-6">
              <div>
                <h2 className="text-3xl font-semibold text-[color:var(--foreground)]">Strengths</h2>
                <p className="mt-2 text-sm leading-6 text-[color:var(--muted-foreground)]">
                  The key reasons this destination makes the shortlist when the right preferences are selected.
                </p>
              </div>
              <div className="grid gap-4">
                {destination.highlights.map((highlight) => (
                  <div key={highlight.title} className="rounded-[22px] bg-white/75 p-4">
                    <div className="text-base font-semibold text-[color:var(--foreground)]">{highlight.title}</div>
                    <p className="mt-2 text-sm leading-6 text-[color:var(--muted-foreground)]">{highlight.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass rounded-[32px]">
            <CardContent className="space-y-5 p-6">
              <h2 className="text-3xl font-semibold text-[color:var(--foreground)]">Tradeoffs</h2>
              <div className="grid gap-4">
                {destination.tradeoffs.map((tradeoff) => (
                  <div key={tradeoff.title} className="rounded-[22px] bg-white/75 p-4">
                    <div className="text-base font-semibold text-[color:var(--foreground)]">{tradeoff.title}</div>
                    <p className="mt-2 text-sm leading-6 text-[color:var(--muted-foreground)]">{tradeoff.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass rounded-[32px]">
            <CardContent className="space-y-5 p-6">
              <h2 className="text-3xl font-semibold text-[color:var(--foreground)]">Quick fit profile</h2>
              <div className="space-y-4">
                <DetailRow label="Travel styles" value={destination.travelStyles.map((style) => travelStyleLabels[style]).join(", ")} />
                <DetailRow label="Trip types" value={destination.tripTypes.map((type) => tripTypeLabels[type]).join(", ")} />
                <DetailRow label="Flight from Germany" value={destination.flightDurationFromGermany.toLowerCase()} />
                <DetailRow label="Direct flight" value={destination.directFlightPossible ? "Often possible" : "Usually one stop"} />
                <DetailRow label="Timezone shift" value={destination.timezoneShiftLevel.toLowerCase()} />
                <DetailRow label="EU member" value={destination.euMember ? "Yes" : "No"} />
              </div>
              <Button asChild className="w-full">
                <Link href="/#finder">Run this against your own preferences</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="glass rounded-[32px]">
            <CardContent className="space-y-4 p-6">
              <h2 className="text-3xl font-semibold text-[color:var(--foreground)]">Map location</h2>
              <LocationPreview
                point={{
                  slug: destination.slug,
                  name: destination.name,
                  country: destination.country,
                  continent: destination.continent,
                  latitude: destination.latitude,
                  longitude: destination.longitude,
                  climateProfile: destination.climateProfile,
                  bestMonths: destination.bestMonths,
                }}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[20px] bg-white/75 p-4">
      <div className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted-foreground)]">{label}</div>
      <div className="mt-2 text-sm font-semibold text-[color:var(--foreground)]">{value}</div>
    </div>
  );
}
