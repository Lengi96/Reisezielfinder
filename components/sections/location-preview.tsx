"use client";

import dynamic from "next/dynamic";

import type { DestinationMapPoint } from "@/lib/data/destinations/catalog";

const LazyDestinationMap = dynamic(
  () => import("@/features/finder/components/destination-map").then((module) => module.DestinationMap),
  { ssr: false },
);

export function LocationPreview({ point }: { point: DestinationMapPoint }) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[color:var(--border)]">
      <LazyDestinationMap points={[point]} activeCountry={point.country} onCountrySelect={() => undefined} />
    </div>
  );
}
