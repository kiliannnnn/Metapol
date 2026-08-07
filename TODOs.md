# TODOs — Metapol

Roadmap for turning Metapol into a real tool for understanding French politics.

---

## Data features

- [x] **Élus search** — search the Répertoire National des Élus by mandate, name and commune via the tabular API (`/officials`, `/fr/elus`).
- [x] **Glossary / pedagogy** — "Comprendre" section with 5 bilingual guides + glossary (`/learn`, `/fr/comprendre`).
- [x] **Election results explorer** — pick an election + place and see turnout and scores by candidate/list (`/elections`, `/fr/elections`).
- [ ] **Parliament activity** — surface Assemblée nationale / Sénat open data (votes, amendments) beyond catalog search.
- [ ] **Saved datasets** — let signed-in users bookmark datasets/searches (Supabase table + dashboard section).
- [ ] Add charts (participation, budgets over time) — consider a small charting lib or SVG rendering server-side.
- [ ] Link related learn guides from explore topic cards (learn → explore already exists).
- [ ] Élus detail view (all mandates of one person across RNE files).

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
