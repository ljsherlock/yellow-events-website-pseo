import Link from "next/link";
import type { Event } from "@/lib/data";

export function EventCard({ event }: { event: Event }) {
  return (
    <Link
      href={`/${event.slug}`}
      className="block border border-gray-200 rounded-xl p-5 md:p-6 hover:border-gray-300 hover:shadow-md transition-all bg-white"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="text-base md:text-lg font-semibold text-gray-900 leading-tight">
          {event.name}
        </h3>
        <span className="shrink-0 text-xs font-medium bg-[#FFE600]/30 text-gray-800 px-2 py-1 rounded-full">
          {event.yellow_score}
        </span>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600 mb-3">
        {event.dates && <span>{event.dates}</span>}
        {event.location && <span>{event.location}</span>}
      </div>

      {event.attendee_count && (
        <p className="text-sm text-gray-500 mb-2">
          {event.attendee_count} attendees
        </p>
      )}

      {event.topics && event.topics.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {event.topics.slice(0, 5).map((topic) => (
            <span
              key={topic}
              className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded"
            >
              {topic}
            </span>
          ))}
          {event.topics.length > 5 && (
            <span className="text-xs text-gray-400">
              +{event.topics.length - 5} more
            </span>
          )}
        </div>
      )}
    </Link>
  );
}
