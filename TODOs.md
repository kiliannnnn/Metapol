# TODOs — Metapol

Roadmap for turning Metapol into a real tool for understanding French politics.

---

## Data features

- [ ] **Élus pages** — dedicated views over the Répertoire National des Élus (search a mayor/MP by name or commune) using the tabular API instead of raw dataset pages.
- [ ] **Election results explorer** — pick an election + commune and see the results, with charts (participation, scores by candidate/list).
- [ ] **Parliament activity** — surface Assemblée nationale / Sénat open data (votes, amendments) with explanations of the legislative process.
- [ ] **Glossary / pedagogy** — short explainers ("what is a loi de finances?", "how are senators elected?") linked from topic pages.
- [ ] **Saved datasets** — let signed-in users bookmark datasets/searches (Supabase table + dashboard section).
- [ ] Add charts (participation, budgets over time) — consider a small charting lib or SVG rendering server-side.

## Technical

- [ ] Cache data.gouv.fr responses more durably (e.g. Supabase or file cache) if traffic grows; current cache is in-memory per server instance.
- [ ] Render dataset descriptions as sanitized markdown instead of plain text.
- [ ] Add hreflang support for dynamic dataset pages (currently only static routes are mapped).
- [ ] Set the final production URL in `astro.config.mjs` (`site`).
- [ ] Replace template favicons/manifest icons with Metapol branding (https://realfavicongenerator.net/).
- [ ] Fill `src/database.types.ts` once a Supabase schema exists.

## Template leftovers (from Astronomia starter)

- [ ] Review legal pages (`privacy`, `cookies`, `mentions légales`, …) and adapt them to Metapol.
- [ ] Update `src/lib/socials.ts` links if the project gets its own accounts.
- [ ] Configure `ADMIN_WHITELIST` and protected routes in `src/middleware.ts` when admin features appear.
