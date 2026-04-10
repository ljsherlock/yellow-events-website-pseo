import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getEventBySlug,
  getAllEventSlugs,
  getAllCategoryPageSlugs,
  getCategoryBySlug,
  isIndustryListSlug,
  getCategorySlug,
} from "@/lib/data";
import { EventCard } from "@/components/EventCard";
import { EventCTA } from "@/components/EventCTA";

const DIMENSION_CONFIG: Record<string, { label: string; max: number }> = {
  audience_quality: { label: "Audience Quality", max: 25 },
  industry_focus: { label: "Industry Focus", max: 20 },
  event_scale: { label: "Event Scale", max: 20 },
  data_richness: { label: "Data Richness", max: 20 },
  networking_opportunity: { label: "Networking", max: 15 },
};

function ScoreDimensions({ dimensions }: { dimensions: Record<string, number> }) {
  return (
    <div className="mt-5 w-full max-w-sm space-y-2">
      {Object.entries(DIMENSION_CONFIG).map(([key, { label, max }]) => {
        const value = dimensions[key] ?? 0;
        const pct = Math.round((value / max) * 100);
        return (
          <div key={key} className="flex items-center gap-3">
            <span className="w-28 shrink-0 text-xs text-gray-500">{label}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-[#FFE600]"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="w-10 text-right text-xs font-semibold text-gray-700">
              {value}/{max}
            </span>
          </div>
        );
      })}
    </div>
  );
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const eventSlugs = getAllEventSlugs().map((slug) => ({ slug }));
  const categorySlugs = getAllCategoryPageSlugs().map((slug) => ({ slug }));
  return [...eventSlugs, ...categorySlugs];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  if (isIndustryListSlug(slug)) {
    const data = getCategoryBySlug(slug);
    if (!data) return {};
    return {
      title: `Best ${data.category} Conferences 2026`,
      description: `Discover the top ${data.category.toLowerCase()} conferences and events in 2026. Compare ${data.events.length} events by attendee count, speakers, and Yellow Score.`,
    };
  }

  const event = getEventBySlug(slug);
  if (!event) return {};
  return {
    title: event.name,
    description:
      event.description?.slice(0, 155) ||
      `${event.name} — ${event.dates} in ${event.location}. Attendees: ${event.attendee_count || "TBA"}. Yellow Score: ${event.yellow_score}/100.`,
  };
}

function EventJsonLd({ event }: { event: ReturnType<typeof getEventBySlug> }) {
  if (!event) return null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: event.description || event.tagline || `${event.name} conference`,
    startDate: event.dates,
    location: {
      "@type": "Place",
      name: event.venue || event.location,
      address: event.location,
    },
    organizer: event.organizer
      ? { "@type": "Organization", name: event.organizer }
      : undefined,
    url: event.website_url,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default async function SlugPage({ params }: PageProps) {
  const { slug } = await params;

  if (isIndustryListSlug(slug)) {
    return <IndustryListPage slug={slug} />;
  }

  const event = getEventBySlug(slug);
  if (!event) notFound();

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 md:py-12">
      <EventJsonLd event={event} />

      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-800">Events</Link>
        <span className="mx-2">/</span>
        <Link
          href={`/${getCategorySlug(event.category)}-2026`}
          className="hover:text-gray-800"
        >
          {event.category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-700">{event.name}</span>
      </nav>

      <header className="mb-8 md:mb-10">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">
            {event.name}
          </h1>
          <div className="shrink-0 flex flex-col items-center bg-[#FFE600]/30 rounded-xl px-4 py-2">
            <span className="text-2xl font-bold text-gray-900">{event.yellow_score}</span>
            <span className="text-[10px] text-gray-600 uppercase tracking-wide">Score</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm md:text-base text-gray-600">
          {event.dates && (
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              {event.dates}
            </span>
          )}
          {event.location && (
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              {event.location}
            </span>
          )}
          {event.attendee_count && (
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              {event.attendee_count} attendees
            </span>
          )}
        </div>

      </header>

      <div className="mb-8 md:mb-10 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8">
        {event.description && (
          <section>
            <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">About</h2>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              {event.description}
            </p>
          </section>
        )}

        {event.yellow_score_dimensions && Object.keys(event.yellow_score_dimensions).length > 0 && (
          <section className="md:w-64">
            <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">Score Breakdown</h2>
            <ScoreDimensions dimensions={event.yellow_score_dimensions} />
          </section>
        )}
      </div>

      {event.yellow_take && (
        <section className="mb-8 md:mb-10 bg-[#FFE600]/10 border border-[#FFE600]/40 rounded-xl p-5 md:p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-2 uppercase tracking-wide">
            Yellow&apos;s Take
          </h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            {event.yellow_take}
          </p>
        </section>
      )}

      {event.topics && event.topics.length > 0 && (
        <section className="mb-8 md:mb-10">
          <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">Topics</h2>
          <div className="flex flex-wrap gap-2">
            {event.topics.map((topic) => (
              <span
                key={topic}
                className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
              >
                {topic}
              </span>
            ))}
          </div>
        </section>
      )}

      {event.speakers && event.speakers.length > 0 && (
        <section className="mb-8 md:mb-10">
          <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">Speakers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {event.speakers.map((speaker) => (
              <div key={speaker.name} className="p-4 border border-gray-200 rounded-lg">
                <p className="font-medium text-gray-900 text-sm">{speaker.name}</p>
                {speaker.title && (
                  <p className="text-xs text-gray-500 mt-0.5">{speaker.title}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {event.ticket_pricing && event.ticket_pricing.length > 0 && (
        <section className="mb-8 md:mb-10">
          <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">Ticket Pricing</h2>
          <div className="border border-gray-200 rounded-xl overflow-hidden">
            {event.ticket_pricing.map((tier, i) => (
              <div
                key={i}
                className={`flex items-center justify-between px-5 py-3 ${i > 0 ? "border-t border-gray-100" : ""}`}
              >
                <span className="text-sm text-gray-700">{tier.tier || "General"}</span>
                <span className="text-sm font-semibold text-gray-900">{tier.price}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {event.website_url && (
        <div className="mb-8">
          <a
            href={event.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-black transition-colors"
          >
            Visit Official Website
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
          </a>
        </div>
      )}

      <EventCTA eventName={event.name} />
    </div>
  );
}

function IndustryListPage({ slug }: { slug: string }) {
  const data = getCategoryBySlug(slug);
  if (!data) notFound();

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 md:py-12">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-800">Events</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-700">{data.category}</span>
      </nav>

      <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3 leading-tight">
        Best {data.category} Conferences 2026
      </h1>
      <p className="text-sm md:text-base text-gray-600 mb-8 md:mb-10 max-w-2xl">
        The top {data.events.length} {data.category.toLowerCase()} conferences
        and events in 2026, ranked by Yellow Score — our composite rating based
        on audience relevance, speaker quality, attendee volume, and data richness.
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
