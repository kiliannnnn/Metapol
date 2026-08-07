# Metapol

**Comprendre la politique française par les données ouvertes.**

Metapol is a web app that helps you understand French political life — elections, elected officials, parliament, public finances — by exploring the open data and APIs published on [data.gouv.fr](https://www.data.gouv.fr).

Built with Astro (SSR), Solid.js, Tailwind CSS + daisyUI, and Supabase for authentication. Localized in French and English.

## What it does today

- **Understand / Comprendre** (`/learn`, `/fr/comprendre`) — plain-language, bilingual guides to French politics: the institutions of the Fifth Republic, every kind of election, how a law is made (navette, 49.3, ordonnances), the state budget (PLF/PLFSS, deficit, debt), and how political life is financed. Plus a **glossary** of 40+ political terms. Every guide deep-links into the live data explorer.
- **Find your officials / Trouver ses élus** (`/officials`, `/fr/elus`) — search mayors, MPs, senators, and councillors by name or commune, live from the Répertoire National des Élus via the tabular API. Resources and columns are detected at runtime, so the feature survives re-uploads by the ministry.
- **Civic assistant** (`/assistant`, `/fr/assistant`) — an optional chat assistant that answers questions about French politics simply and neutrally, powered by your own self-hosted [Ollama](https://ollama.com) server (nothing leaves your network). Enable it by setting `OLLAMA_URL` in `.env`; the answer stream is proxied through `/api/assistant`.
- **Topic hub** (`/datasets`, `/fr/donnees`) — curated political topics (élections, élus, parlement, budget de l'État, collectivités, vie politique), each opening a live search against the data.gouv.fr catalog.
- **Dataset search** — full-text search over the data.gouv.fr dataset catalog with pagination.
- **Dataset pages** (`/datasets/<slug>`) — metadata, description, downloadable files, and a live preview of the first rows of tabular resources via the [tabular API](https://tabular-api.data.gouv.fr/api/doc).

## data.gouv.fr integration

All API access lives in `src/lib/datagouv.ts`:

- **Catalog API** — `https://www.data.gouv.fr/api/1/` for dataset search and dataset details ([API reference](https://doc.data.gouv.fr/api/reference/)).
- **Tabular API** — `https://tabular-api.data.gouv.fr/api/` to read rows of CSV/XLSX resources without downloading files.

Both APIs are public and require no API key for read access. Requests are made server-side (SSR) with a 10s timeout and a small in-memory cache (5 min TTL) to stay friendly to the public infrastructure.

Curated topics are defined in `src/lib/topics.ts` — each topic is just a full-text query, so nothing breaks when data.gouv.fr reorganizes its catalog. Topic labels live in the locale files (`src/i18n/locales/*.ts`) under `topic.<slug>.*`.

## Quick start

Requirements: Node.js (>= 22) and npm or pnpm.

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

The data exploration pages work without any configuration. Authentication (optional) needs a `.env` created from `.env.example` with your Supabase keys — without them, auth is simply disabled.

## Project structure (the parts that matter)

- `src/lib/datagouv.ts` — typed data.gouv.fr API client (search, dataset, tabular rows with column filters).
- `src/lib/rne.ts` — Répertoire National des Élus access: dataset lookup with fallback, resource matching by title, runtime column detection, filtered search.
- `src/lib/learn/` — the "Understand" content model (`types.ts`), registry (`index.ts`) and bilingual articles + glossary (`content/*.ts`).
- `src/lib/topics.ts` — curated political topics shown on the explore page.
- `src/components/learn/` — article renderer (text / key-facts / timeline / dataset-links sections), learn index, glossary.
- `src/components/datagouv/` — `DatasetSearch.astro`, `DatasetDetail.astro`, `ElusSearch.astro`.
- `src/pages/{learn,officials,datasets}/` and `src/pages/fr/{comprendre,elus,donnees}/` — English and French routes.
- `src/i18n/` — locales (en/fr), localized route slugs, translation helpers.
- `src/middleware.ts` — auth/protected routes and error page handling.

## Environment variables

None are required for the data features. Optional:

- Server-side: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `ADMIN_WHITELIST` (comma-separated user IDs)
- Public: `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_ANON_KEY`, `PUBLIC_RYBBIT_URL`, `PUBLIC_RYBBIT_SITE_ID`
- Assistant: `OLLAMA_URL` (e.g. `http://192.168.1.19:11434`), `OLLAMA_MODEL` (optional; defaults to the first installed model)

## Roadmap

See `TODOs.md` for the current roadmap.

## License

See `LICENSE` at the repository root.
