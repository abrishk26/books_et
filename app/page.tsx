import type { Metadata } from "next";
import { Hero } from "@/components/site/hero";
import { HeroDeck } from "@/components/site/hero-deck";
import { InfoStrip } from "@/components/site/info-strip";
import { NewArrivals } from "@/components/site/new-arrivals";

export const metadata: Metadata = {
  title: "books.et — Find your next great read",
};

// No awaits here: the page shell renders immediately, and the cover deck and the
// arrivals grid each stream in from their own Suspense boundary, in parallel.
export default function HomePage() {
  return (
    <>
      <Hero deck={<HeroDeck />} />
      <InfoStrip />
      <NewArrivals />
    </>
  );
}
