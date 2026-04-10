import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getCityBySlug, getAllCitySlugs } from "@/lib/data";
import { EventCard } from "@/components/EventCard";
import { EventCTA } from "@/components/EventCTA";

interface PageProps {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return getAllCitySlugs().map((city) => ({ city }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city } = await params;
  const data = getCityBySlug(city);
  if (!data) return {};

  const cityName = data.city.replace(/,\s*[A-Z]{2}\.?$/, "");
  return {
    title: `Best Tech Conferences in ${cityName} 2026`,
    description: `Discover ${data.events.length} top tech conferences and industry events in ${cityName} in 2026. Compare events by Yellow Score, speakers, and attendee count.`,
  };
}

export default async function CityPage({ params }: PageProps) {
  const { city } = await params;
  const data = getCityBySlug(city);
  if (!data) notFound();

  const cityName = data.city.replace(/,\s*[A-Z]{2}\.?$/, "");

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 md:py-12">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-800">Events</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-700">{cityName}</span>
      </nav>

      <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3 leading-tight">
        Best Tech Conferences in {cityName} (2026)
      </h1>
      <p className="text-sm md:text-base text-gray-600 mb-8 md:mb-10 max-w-2xl">
        The top {data.events.length} tech conferences and events happening in{" "}
        {cityName} in 2026, ranked by Yellow Score.
      </p>

      <div className="space-y-4">
        {data.events.map((event) => (
          <EventCard key={event.slug} event={event} />
        ))}
      </div>

      <EventCTA />
    </div>
  );
}
