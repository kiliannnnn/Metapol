/**
 * Minimal typed client for the data.gouv.fr APIs.
 *
 * - Catalog API (datasets, organizations…): https://www.data.gouv.fr/api/1/
 *   Docs: https://doc.data.gouv.fr/api/reference/
 * - Tabular API (rows of CSV/XLSX resources): https://tabular-api.data.gouv.fr/api/
 *   Docs: https://tabular-api.data.gouv.fr/api/doc
 *
 * Both APIs are public and require no authentication for read access.
 */

const CATALOG_API = 'https://www.data.gouv.fr/api/1';
const TABULAR_API = 'https://tabular-api.data.gouv.fr/api';

const FETCH_TIMEOUT_MS = 10_000;
const CACHE_TTL_MS = 5 * 60 * 1000;

export class DataGouvError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'DataGouvError';
  }
}

export type DatasetOrganization = {
  id: string;
  name: string;
  page?: string;
  logo?: string;
};

export type DatasetResource = {
  id: string;
  title: string;
  format?: string | null;
  filesize?: number | null;
  url: string;
  last_modified?: string | null;
  description?: string | null;
};

export type DatasetSummary = {
  id: string;
  slug: string;
  title: string;
  description?: string | null;
  page: string;
  last_update?: string | null;
  organization?: DatasetOrganization | null;
  metrics?: { views?: number; followers?: number; reuses?: number } | null;
};

export type Dataset = DatasetSummary & {
  frequency?: string | null;
  temporal_coverage?: { start?: string; end?: string } | null;
  resources: DatasetResource[];
  tags?: string[];
};

export type Paginated<T> = {
  data: T[];
  page: number;
  page_size: number;
  total: number;
  next_page?: string | null;
  previous_page?: string | null;
};

export type TabularRows = {
  columns: string[];
  rows: Record<string, unknown>[];
  total?: number;
};

// Tiny in-memory TTL cache so repeated SSR renders don't hammer the public API.
const cache = new Map<string, { expires: number; value: unknown }>();

async function getJson<T>(url: string): Promise<T> {
  const hit = cache.get(url);
  if (hit && hit.expires > Date.now()) return hit.value as T;

  let res: Response;
  try {
    res = await fetch(url, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
  } catch (err) {
    throw new DataGouvError(`data.gouv.fr request failed: ${(err as Error).message}`);
  }

  if (!res.ok) {
    throw new DataGouvError(`data.gouv.fr answered ${res.status} for ${url}`, res.status);
  }

  const value = (await res.json()) as T;
  cache.set(url, { expires: Date.now() + CACHE_TTL_MS, value });
  return value;
}

/**
 * Full-text search over the data.gouv.fr dataset catalog.
 */
export async function searchDatasets(options: {
  q: string;
  page?: number;
  pageSize?: number;
}): Promise<Paginated<DatasetSummary>> {
  const params = new URLSearchParams({
    q: options.q,
    page: String(options.page ?? 1),
    page_size: String(options.pageSize ?? 10),
  });
  return getJson<Paginated<DatasetSummary>>(`${CATALOG_API}/datasets/?${params}`);
}

/**
 * Fetch a single dataset by id or slug. Returns null when the dataset does not exist.
 */
export async function getDataset(idOrSlug: string): Promise<Dataset | null> {
  try {
    return await getJson<Dataset>(`${CATALOG_API}/datasets/${encodeURIComponent(idOrSlug)}/`);
  } catch (err) {
    if (err instanceof DataGouvError && err.status === 404) return null;
    throw err;
  }
}

/**
 * Read the first rows of a tabular resource (CSV/XLSX) through the tabular API.
 * Returns null when the resource has not been parsed by the tabular service.
 *
 * `filters` are column filters in the tabular API syntax, e.g.
 * `{ "Libellé de la commune__contains": "Lyon" }`.
 */
export async function getTabularRows(
  resourceId: string,
  options: { page?: number; pageSize?: number; filters?: Record<string, string> } = {},
): Promise<TabularRows | null> {
  const params = new URLSearchParams({
    page: String(options.page ?? 1),
    page_size: String(options.pageSize ?? 10),
  });
  for (const [key, value] of Object.entries(options.filters ?? {})) {
    if (value) params.set(key, value);
  }

  type TabularResponse = {
    data: Record<string, unknown>[];
    meta?: { total?: number };
  };

  try {
    const res = await getJson<TabularResponse>(
      `${TABULAR_API}/resources/${encodeURIComponent(resourceId)}/data/?${params}`,
    );
    const rows = res.data ?? [];
    // Column order comes from the first row; "__id" is a technical column added by the API.
    const columns = rows.length ? Object.keys(rows[0]).filter((c) => c !== '__id') : [];
    return { columns, rows, total: res.meta?.total };
  } catch (err) {
    if (err instanceof DataGouvError && err.status && err.status < 500) return null;
    throw err;
  }
}

/** Formats considered previewable through the tabular API. */
export function isTabularFormat(format?: string | null): boolean {
  if (!format) return false;
  return ['csv', 'xlsx', 'xls'].includes(format.toLowerCase());
}

/** Human-readable file size (e.g. 1.2 MB). */
export function formatFilesize(bytes?: number | null): string | null {
  if (!bytes || bytes <= 0) return null;
  const units = ['B', 'kB', 'MB', 'GB'];
  let value = bytes;
  let unit = 0;
  while (value >= 1000 && unit < units.length - 1) {
    value /= 1000;
    unit++;
  }
  return `${value < 10 && unit > 0 ? value.toFixed(1) : Math.round(value)} ${units[unit]}`;
}

/** Format an ISO date for display in the given locale. */
export function formatDate(iso?: string | null, lang: string = 'fr'): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * data.gouv.fr descriptions are markdown; strip the most common markup so we
 * can show a clean plain-text excerpt without pulling in a markdown parser.
 */
export function plainTextExcerpt(markdown?: string | null, maxLength = 280): string {
  if (!markdown) return '';
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
}
