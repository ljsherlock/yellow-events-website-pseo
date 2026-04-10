"use client";

import { useState } from "react";
import Link from "next/link";

const WEBAPP_URL = "https://web.helloyellow.ai";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 md:py-6 flex items-center justify-between">
        <a href="https://helloyellow.ai" className="flex items-center cursor-pointer">
          <img src="/events/Yellow_Logo.svg" alt="Yellow" className="h-7 md:h-8" />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <a
            href="https://helloyellow.ai/features"
            className="text-sm font-medium text-gray-700 hover:text-black transition-colors"
          >
            Features
          </a>
          <a
            href="https://helloyellow.ai/pricing"
            className="text-sm font-medium text-gray-700 hover:text-black transition-colors"
          >
            Pricing
          </a>
          <Link
            href="/"
            className="text-sm font-medium text-gray-700 hover:text-black transition-colors"
          >
            Events
          </Link>
          <a
            href={`${WEBAPP_URL}?utm_source=events_site&utm_medium=web&utm_campaign=header_cta`}
            className="px-6 py-2.5 bg-[#FFE600] text-black text-sm font-semibold rounded-full hover:bg-[#FFD000] transition-all shadow-lg hover:shadow-xl"
          >
            Get Yellow Events Free
          </a>
        </nav>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 -mr-2 cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-100">
          <nav className="flex flex-col px-6 py-4 gap-4">
            <a
              href="https://helloyellow.ai/features"
              className="text-base font-medium text-gray-700 hover:text-black transition-colors py-2"
            >
              Features
            </a>
            <a
              href="https://helloyellow.ai/pricing"
              className="text-base font-medium text-gray-700 hover:text-black transition-colors py-2"
            >
              Pricing
            </a>
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-gray-700 hover:text-black transition-colors py-2"
            >
              Events
            </Link>
            <a
              href={`${WEBAPP_URL}?utm_source=events_site&utm_medium=web&utm_campaign=header_cta_mobile`}
              className="px-6 py-3 bg-[#FFE600] text-black text-base font-semibold rounded-full hover:bg-[#FFD000] transition-all text-center shadow-lg hover:shadow-xl"
            >
              Get Yellow Events Free
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
