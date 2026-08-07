# Agent guidelines for Metapol

Metapol is a bilingual (fr/en) Astro SSR app that helps people understand
French politics through the open data and APIs of data.gouv.fr.

## Git & commits

- **Commit clean and descriptive commits.** One logical change per commit —
  don't bundle unrelated features, fixes, or renames together.
- Subject line: imperative mood, ≤ 72 chars, says *what* changed
  (e.g. `Add elected-officials search over the RNE`).
- Body: explain *why* and anything non-obvious (data contracts, fallbacks,
  known limitations). Wrap at ~72 chars.
- Never commit `.env`, credentials, or `dist/`.
- Run `npm run build` before committing; it must pass.

## Architecture conventions

- All data.gouv.fr access goes through `src/lib/datagouv.ts` (catalog API +
  tabular API). Never fetch those APIs directly from pages/components.
- Never hardcode data.gouv.fr resource IDs or CSV column names: locate
  datasets by slug (with search fallback), match resources by title, detect
  columns from data (see `src/lib/rne.ts`). Ministry re-uploads must not
  break features.
- Every user-facing string lives in `src/i18n/locales/{en,fr}.ts` — both
  languages, always. Localized route slugs live in `src/i18n/routes.ts`.
- Every page exists twice: English under `src/pages/...`, French under
  `src/pages/fr/...`. Keep them thin; shared markup goes in a component.
- Educational content (`src/lib/learn/content/`) is typed data
  (`src/lib/learn/types.ts`): neutral, factual, pedagogical, bilingual,
  no current officeholders or parties named.
- External calls made during SSR need a timeout and must degrade gracefully
  to a translated error state — a dead API must never break a page.

## Dev notes

- `npm run dev` / `npm run build` / `npm run preview` (Node >= 22).
- Changes to `astro.config.mjs` require a dev-server restart.
- Supabase auth is optional; without `.env` keys, auth is disabled and the
  rest of the site must keep working.
