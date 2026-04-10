import { MetadataRoute } from "next";
import { getAllEventSlugs, getAllCategoryPageSlugs, getAllCitySlugs } from "@/lib/data";

export const dynamic = "force-static";

const BASE_URL = "https://helloyellow.ai/events";

export default function sitemap(): MetadataRoute.Sitemap {
  const eventPages = getAllEventSlugs().map((slug) => ({
    url: `${BASE_URL}/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const categoryPages = getAllCategoryPageSlugs().map((slug) => ({
    url: `${BASE_URL}/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const cityPages = getAllCitySlugs().map((slug) => ({
    url: `${BASE_URL}/in/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...categoryPages,
    ...cityPages,
    ...eventPages,
  ];
}
