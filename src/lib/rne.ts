/**
 * Access to the Répertoire National des Élus (RNE) — the official directory of
 * all French elected officials, published on data.gouv.fr by the Ministry of
 * the Interior.
 *
 * Nothing here hardcodes resource IDs or column names: the dataset is located
 * by slug (with a search fallback), the right CSV is picked by matching its
 * title, and columns are detected from the data itself. This keeps the feature
 * working when the ministry re-uploads files.
 */

import {
  getDataset,
  getTabularRows,
  searchDatasets,
  isTabularFormat,
  type Dataset,
  type DatasetResource,
} from './datagouv';

const RNE_SLUG_CANDIDATES = [
  'repertoire-national-des-elus-1',
  'repertoire-national-des-elus',
];

export type MandateType = {
  slug: string;
  emoji: string;
  /** Matches the title of the matching RNE resource (CSV). */
  pattern: RegExp;
  /** Whether searching by commune makes sense for this mandate. */
  communeSearch: boolean;
};

export const mandateTypes: MandateType[] = [
  { slug: 'maires', emoji: '🏘️', pattern: /maires/i, communeSearch: true },
  { slug: 'conseillers-municipaux', emoji: '🏛️', pattern: /conseillers?\s+municipaux/i, communeSearch: true },
  { slug: 'deputes', emoji: '🗣️', pattern: /d[ée]put[ée]s(?!.*europ)/i, communeSearch: false },
  { slug: 'senateurs', emoji: '⚖️', pattern: /s[ée]nateurs/i, communeSearch: false },
  { slug: 'conseillers-departementaux', emoji: '🗺️', pattern: /d[ée]partementaux/i, communeSearch: false },
  { slug: 'conseillers-regionaux', emoji: '🌍', pattern: /r[ée]gionaux/i, communeSearch: false },
  { slug: 'deputes-europeens', emoji: '🇪🇺', pattern: /europ[ée]en/i, communeSearch: false },
];

export function getMandateType(slug?: string | null): MandateType | null {
  if (!slug) return null;
  return mandateTypes.find((m) => m.slug === slug) ?? null;
}

/** Locate the RNE dataset by slug, falling back to a catalog search. */
export async function getRneDataset(): Promise<Dataset | null> {
  for (const slug of RNE_SLUG_CANDIDATES) {
    const dataset = await getDataset(slug);
    if (dataset) return dataset;
  }
  const results = await searchDatasets({ q: 'répertoire national des élus', pageSize: 5 });
  const match = results.data.find((d) => /r[ée]pertoire\s+national\s+des\s+[ée]lus/i.test(d.title));
  return match ? getDataset(match.id) : null;
}

export function findMandateResource(dataset: Dataset, type: MandateType): DatasetResource | null {
  const candidates = dataset.resources.filter(
    (r) => isTabularFormat(r.format) && type.pattern.test(r.title),
  );
  // Prefer CSV over spreadsheet formats when both exist.
  return (
    candidates.find((r) => r.format?.toLowerCase() === 'csv') ?? candidates[0] ?? null
  );
}

export type RneColumns = {
  name?: string;
  firstName?: string;
  commune?: string;
  /** "Code du département" — used by the map filter. */
  deptCode?: string;
  /** Columns worth displaying in the results table, in a sensible order. */
  display: string[];
};

const DISPLAY_PATTERNS: RegExp[] = [
  /pr[ée]nom/i,
  /^nom|nom de l/i,
  /sexe/i,
  /date de naissance/i,
  /libell[ée].*(profession|cat[ée]gorie)/i,
  /libell[ée].*commune/i,
  /libell[ée].*d[ée]partement/i,
  /libell[ée].*r[ée]gion/i,
  /libell[ée].*circonscription/i,
  /d[ée]but du mandat/i,
  /d[ée]but de la fonction|libell[ée].*fonction/i,
];

const MAX_DISPLAY_COLUMNS = 8;

/** Infer the useful columns of an RNE file from its header names. */
export function detectRneColumns(columns: string[]): RneColumns {
  const find = (pattern: RegExp, exclude?: RegExp) =>
    columns.find((c) => pattern.test(c) && !(exclude && exclude.test(c)));

  const firstName = find(/pr[ée]nom/i);
  const name = find(/nom/i, /pr[ée]nom/i);
  const commune = find(/libell[ée].*commune/i) ?? find(/commune/i, /code/i);
  const deptCode = find(/^code.*d[ée]partement/i);

  const display: string[] = [];
  for (const pattern of DISPLAY_PATTERNS) {
    const col = columns.find((c) => pattern.test(c) && !display.includes(c));
    if (col) display.push(col);
    if (display.length >= MAX_DISPLAY_COLUMNS) break;
  }
  if (display.length === 0) display.push(...columns.slice(0, MAX_DISPLAY_COLUMNS));

  return { name, firstName, commune, deptCode, display };
}

/** RNE stores last names in uppercase. */
function normalizeName(input: string): string {
  return input.trim().toLocaleUpperCase('fr-FR');
}

/** Commune labels are capitalized ("Le Havre", "Saint-Étienne"). */
function normalizeCommune(input: string): string {
  return input
    .trim()
    .toLocaleLowerCase('fr-FR')
    .replace(/(^|[\s\-'])(\p{L})/gu, (_, sep, letter) => sep + letter.toLocaleUpperCase('fr-FR'));
}

export type ElusSearchResult = {
  columns: RneColumns;
  rows: Record<string, unknown>[];
  total?: number;
  resourceTitle: string;
  datasetPage: string;
};

/**
 * Search elected officials of a given mandate type by (last) name, commune
 * and/or département code (from the map filter).
 * Returns null when the RNE dataset or resource cannot be located.
 */
export async function searchElus(options: {
  type: MandateType;
  name?: string;
  commune?: string;
  /** INSEE département code, e.g. "69", "2A", "971". */
  departementCode?: string;
  page?: number;
  pageSize?: number;
}): Promise<ElusSearchResult | null> {
  const dataset = await getRneDataset();
  if (!dataset) return null;

  const resource = findMandateResource(dataset, options.type);
  if (!resource) return null;

  // One unfiltered row to learn the column layout of this file.
  const sample = await getTabularRows(resource.id, { pageSize: 1 });
  if (!sample || sample.columns.length === 0) return null;
  const columns = detectRneColumns(sample.columns);

  const filters: Record<string, string> = {};
  if (options.name && columns.name) {
    filters[`${columns.name}__contains`] = normalizeName(options.name);
  }
  if (options.commune && columns.commune) {
    filters[`${columns.commune}__contains`] = normalizeCommune(options.commune);
  }

  const query = (deptCode?: string) => {
    const all = { ...filters };
    if (deptCode && columns.deptCode) all[`${columns.deptCode}__exact`] = deptCode;
    return getTabularRows(resource.id, {
      page: options.page ?? 1,
      pageSize: options.pageSize ?? 20,
      filters: all,
    });
  };

  let data = await query(options.departementCode);
  // Files disagree on zero-padding ("01" vs "1") — retry unpadded when empty.
  if (data && data.rows.length === 0 && /^0\d$/.test(options.departementCode ?? '')) {
    const retry = await query(options.departementCode!.slice(1));
    if (retry && retry.rows.length > 0) data = retry;
  }
  if (!data) return null;

  return {
    columns,
    rows: data.rows,
    total: data.total,
    resourceTitle: resource.title,
    datasetPage: dataset.page,
  };
}
