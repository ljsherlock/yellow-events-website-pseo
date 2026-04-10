# Yellow Events — Programmatic SEO Site

Next.js app serving event directory pages on `helloyellow.ai/events/*` via Vercel rewrites.

## Architecture

Separate app from the main marketing site (`yellow-planner-website`). Served on the same domain using Vercel path rewrites — no subdomain, no reverse proxy.

## Page templates

| Template | URL pattern | Description |
|---|---|---|
| Event profiles | `/events/{event-slug}` | Individual event pages with full details |
| Industry lists | `/events/best-{industry}-conferences-{year}` | Events grouped by category |
| City pages | `/events/in/{city}` | Events grouped by location |

## Batch 1

~122 pages: 89 event profiles + 21 industry lists + 12 city pages. Events selected from `yellow-event-list-db-v1.json` (score >= 80 + manually added high-profile events).

## Related files

- `../event-scraping/data/yellow-event-list-db-v1.json` — Batch 1 event data
- `../event-scraping/data/events-v8-deduped.json` — Full 701-event dataset
- `../programmatic-seo-update-2026-04-10.md` — Strategy and deployment decisions
- `../programmatic-seo-roadmap.md` — Full roadmap (phases 1-3)
