import { HeroSection } from "@/components/sections/hero-section";
import { FinderShell } from "@/features/finder/components/finder-shell";
import { destinationCountryOptions, destinationMapPoints } from "@/lib/data/destinations";

export default function Home() {
  return (
    <main className="pb-16">
      <HeroSection />
      <FinderShell countryOptions={destinationCountryOptions} mapPoints={destinationMapPoints} />
    </main>
  );
}
