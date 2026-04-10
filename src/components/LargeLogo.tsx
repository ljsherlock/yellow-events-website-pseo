"use client";

import { useEffect, useRef, useState } from "react";

export function LargeLogo() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="overflow-hidden" style={{ marginBottom: 0, paddingBottom: 0 }}>
      <div
        className={`text-center mb-2 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-24"
        }`}
      >
        <span
          className="block text-2xl md:text-4xl lg:text-5xl"
          style={{
            fontFamily: "'Instrument Sans', sans-serif",
            fontWeight: 600,
            letterSpacing: "-0.04em",
          }}
        >
          Yellow Events
        </span>
        <span
          className="block text-xl md:text-3xl lg:text-4xl"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontStyle: "italic",
            fontWeight: 400,
          }}
        >
          The future of event intelligence.
        </span>
      </div>
      <div
        ref={ref}
        className={`w-full flex items-center justify-center transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-24"
        }`}
      >
        <img
          src="/events/yellow-logo-large.svg"
          alt="Yellow"
          className="w-full h-auto"
          style={{
            maxWidth: "1440px",
            aspectRatio: "1440 / 355",
          }}
        />
      </div>
    </section>
  );
}
