# PortTrip Concierge Upgrade Blueprint

## Updated folder structure

- `src/App.tsx` — Cruise Intelligence System UI and route handling.
- `src/data.ts` — scalable data models, seeded port data, blog list, long-tail route list, and schema model map.
- `src/App.css` and `src/index.css` — nautical theme and mobile-first layout updates.
- `public/sitemap.xml` and `public/robots.txt` — technical SEO baseline assets.

## New components and feature blocks

- Ship-Aware Intelligence Layer with return-to-ship safety timer and risk indicator.
- Budget Intelligence Mode with ship-vs-DIY savings visualization.
- Dynamic Itinerary Builder with reorder and route optimization actions.
- Cruise mode personalization toggles.
- Premium feature comparison table (Free vs Pro).
- Programmatic SEO preview network section.
- Blog engine scaffold with 15 launch topics.
- AI content assistant block for internal editorial operations.

## Stripe and auth

No Stripe or auth logic existed in this starter app; therefore no payment or auth code paths were removed or altered.

## Scalability notes

The data model map in `src/data.ts` is modular and supports expansion to 1000+ ports and route variants by adding normalized tables/collections.
