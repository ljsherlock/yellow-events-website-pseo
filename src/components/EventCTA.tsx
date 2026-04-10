const WEBAPP_URL = "https://web.helloyellow.ai";

export function EventCTA({ eventName }: { eventName?: string }) {
  const heading = eventName
    ? `Exhibiting at ${eventName}?`
    : "Going to an event?";

  return (
    <section className="my-12 md:my-16 p-6 md:p-10 bg-gray-50 rounded-2xl border border-gray-100">
      <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">
        {heading}
      </h2>
      <p className="text-sm md:text-base text-gray-600 mb-6 max-w-2xl">
        Yellow Events helps you enrich your contact list, score leads against
        your ICP, and draft personalized follow-ups — before, during, and after
        the event.
      </p>
      <a
        href={`${WEBAPP_URL}?utm_source=events_site&utm_medium=web&utm_campaign=event_page_cta`}
        className="inline-block px-6 py-3 bg-[#FFE600] text-black text-sm font-semibold rounded-full hover:bg-[#FFD000] transition-all shadow-lg hover:shadow-xl"
      >
        Try Yellow Events Free
      </a>
    </section>
  );
}
