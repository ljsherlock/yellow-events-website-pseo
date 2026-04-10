import eventsJson from "../../data/events.json";

export interface Speaker {
  name: string;
  title: string;
}

export interface Event {
  name: string;
  slug: string;
  category: string;
  dates: string;
  location: string;
  venue?: string;
  website_url: string;
  description?: string;
  tagline?: string;
  organizer?: string;
  attendee_count?: string;
  topics?: string[];
  speakers?: Speaker[];
  sponsors?: unknown[];
  ticket_pricing?: { tier?: string; price: string }[];
  booth_pricing?: unknown[];
  og_image?: string;
  yellow_score: number;
  yellow_score_dimensions?: Record<string, number>;
  yellow_take?: string;
  links?: Record<string, string>;
  upcoming?: boolean;
}

const events = eventsJson as Event[];

const categorySlugMap: Record<string, string> = {
  "Healthcare / MedTech": "best-healthcare-medtech-conferences",
  "Marketing / Advertising": "best-marketing-advertising-conferences",
  "Cloud / Infrastructure": "best-cloud-infrastructure-conferences",
  "Fintech / Payments": "best-fintech-payments-conferences",
  "Cybersecurity": "best-cybersecurity-conferences",
  "SaaS / Software": "best-saas-software-conferences",
  "Startup / VC": "best-startup-vc-conferences",
  "E-commerce / Retail": "best-ecommerce-retail-conferences",
  "Blockchain / Web3 / Crypto": "best-blockchain-web3-crypto-conferences",
  "Data / Analytics": "best-data-analytics-conferences",
  "Energy / CleanTech": "best-energy-cleantech-conferences",
  "Trade Show (non-tech)": "best-trade-show-conferences",
  "Hardware / Electronics / IoT": "best-hardware-electronics-iot-conferences",
  "Media / Entertainment": "best-media-entertainment-conferences",
  "AI / Machine Learning": "best-ai-machine-learning-conferences",
  "Developer / DevOps": "best-developer-devops-conferences",
  "General Tech": "best-general-tech-conferences",
  "Supply Chain / Logistics": "best-supply-chain-logistics-conferences",
  "Gaming": "best-gaming-conferences",
  "HR / People": "best-hr-people-conferences",
  "Manufacturing / Industrial": "best-manufacturing-industrial-conferences",
};

const slugToCategoryMap = Object.fromEntries(
  Object.entries(categorySlugMap).map(([cat, slug]) => [slug, cat])
);

function normalizeCity(location: string): string {
  if (location.includes("New York")) return "New York City, NY";
  return location;
}

function cityToSlug(city: string): string {
  return city
    .replace(/,\s*[A-Z]{2}\.?$/, "")
    .replace(/\./g, "")
    .toLowerCase()
    .replace(/\s+/g, "-");
}

const slugToCityMap: Record<string, string> = {};
for (const event of events) {
  const normalized = normalizeCity(event.location || "");
  const slug = cityToSlug(normalized);
  if (!slugToCityMap[slug]) {
    slugToCityMap[slug] = normalized;
  }
}

// --- Public API ---

export function getAllEvents(): Event[] {
  return events.sort((a, b) => b.yellow_score - a.yellow_score);
}

export function getEventBySlug(slug: string): Event | undefined {
  return events.find((e) => e.slug === slug);
}

export function getAllEventSlugs(): string[] {
  return events.map((e) => e.slug);
}

export function getCategories(): { category: string; slug: string; count: number }[] {
  const counts: Record<string, number> = {};
  for (const event of events) {
    counts[event.category] = (counts[event.category] || 0) + 1;
  }
  return Object.entries(counts)
    .map(([category, count]) => ({
      category,
      slug: categorySlugMap[category] || category.toLowerCase().replace(/\s+/g, "-"),
      count,
    }))
    .sort((a, b) => b.count - a.count);
}

export function getCategoryBySlug(
  slug: string
): { category: string; events: Event[] } | undefined {
  const baseSlug = slug.replace(/-\d{4}$/, "");
  const category = slugToCategoryMap[baseSlug];
  if (!category) return undefined;
  const categoryEvents = events
    .filter((e) => e.category === category)
    .sort((a, b) => b.yellow_score - a.yellow_score);
  return { category, events: categoryEvents };
}

export function getAllCategoryPageSlugs(): string[] {
  const categories = getCategories();
  return categories.map((c) => `${c.slug}-2026`);
}

export function isIndustryListSlug(slug: string): boolean {
  const baseSlug = slug.replace(/-\d{4}$/, "");
  return baseSlug in slugToCategoryMap;
}

export function getCities(): { city: string; slug: string; count: number }[] {
  const counts: Record<string, number> = {};
  for (const event of events) {
    const normalized = normalizeCity(event.location || "");
    counts[normalized] = (counts[normalized] || 0) + 1;
  }
  return Object.entries(counts)
    .filter(([, count]) => count >= 3)
    .map(([city, count]) => ({
      city,
      slug: cityToSlug(city),
      count,
    }))
    .sort((a, b) => b.count - a.count);
}

export function getCityBySlug(
  slug: string
): { city: string; events: Event[] } | undefined {
  const city = slugToCityMap[slug];
  if (!city) return undefined;
  const cityEvents = events
    .filter((e) => normalizeCity(e.location || "") === city)
    .sort((a, b) => b.yellow_score - a.yellow_score);
  if (cityEvents.length === 0) return undefined;
  return { city, events: cityEvents };
}

export function getAllCitySlugs(): string[] {
  return getCities().map((c) => c.slug);
}

export function getCategorySlug(category: string): string {
  return categorySlugMap[category] || category.toLowerCase().replace(/\s+/g, "-");
}

export { cityToSlug, normalizeCity };
