import Link from "next/link";
import { getAllEvents, getCategories, getCities, getCategorySlug } from "@/lib/data";
import { EventCard } from "@/components/EventCard";
import { EventCTA } from "@/components/EventCTA";

export default function EventsIndexPage() {
  const allEvents = getAllEvents();
  const categories = getCategories();
  const cities = getCities();
  const featured = allEvents.slice(0, 12);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 md:py-12">
      <header className="mb-10 md:mb-14 text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
          Events Directory
        </h1>
        <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
          The top tech conferences and industry events in
          2026, scored and ranked for marketers.
        </p>
        <p className="text-sm md:text-base text-gray-500 max-w-2xl mx-auto mt-4">
          Every event is rated using the same Yellow Score engine that powers{" "}
          <a href="https://helloyellow.ai" className="text-gray-700 underline hover:text-black">
            Yellow Events
          </a>
          &nbsp;— helping event marketers find the conferences that best match
          their audience, industry, and goals.
        </p>
      </header>

      <section className="mb-12 md:mb-16">
        <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-6">
          Top-Rated Events
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {featured.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </div>
        {/* <div className="mt-6 text-center space-y-1">
          <span className="text-sm text-gray-500">
            Showing top 12 of {allEvents.length} events
          </span>
          <p className="text-sm font-medium text-gray-700">
            More Yellow Scored events coming soon!
          </p>
        </div> */}
      </section>

      <section className="mb-12 md:mb-16">
        <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-6">
          Browse by Industry
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/${getCategorySlug(cat.category)}-2026`}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-sm transition-all bg-white"
            >
              <span className="text-sm font-medium text-gray-800">
                {cat.category}
              </span>
              <span className="text-xs text-gray-500">{cat.count}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-12 md:mb-16">
        <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-6">
          Browse by City
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {cities.map((city) => (
            <Link
              key={city.slug}
              href={`/in/${city.slug}`}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-sm transition-all bg-white"
            >
              <span className="text-sm font-medium text-gray-800">
                {city.city.replace(/,\s*[A-Z]{2}\.?$/, "")}
              </span>
              <span className="text-xs text-gray-500">{city.count}</span>
            </Link>
          ))}
        </div>
      </section>

      <EventCTA />
    </div>
  );
}
