/**
 * Election results from the official Ministry of the Interior datasets on
 * data.gouv.fr (présidentielle, législatives, européennes).
 *
 * Nothing here hardcodes resource IDs or column names: each election's dataset
 * is located by slug (with a search fallback), the geographic level file is
 * picked by matching resource titles, and columns are detected from the data.
 *
 * Two column layouts exist in the wild:
 * - 2024-style "wide numbered": candidate blocks are suffixed with an index
 *   ("Nom candidat 1", "Voix 1", "% Voix/exprimés 1", …).
 * - 2022-style "positional": only the first candidate block has named headers
 *   ("N°Panneau", "Nom", "Voix", …), the following blocks arrive as
 *   "Unnamed: N" columns and are decoded by position.
 *
 * Not every file is parsed by the tabular API (some commune-level files 404),
 * so resources are probed and the geographic level degrades gracefully.
 */

import {
  getDataset,
  getTabularRows,
  searchDatasets,
  type Dataset,
  type DatasetResource,
} from './datagouv';

export type Election = {
  slug: string;
  /** Year, for display grouping. */
  year: number;
  /** data.gouv.fr dataset slug candidates, tried in order. */
  datasetSlugs: string[];
  /** Catalog search fallback if the slugs stop resolving. */
  searchQuery: string;
  /** Validates the search fallback result. */
  titlePattern: RegExp;
};

/** Newest first — this is also the order shown in the UI. */
export const elections: Election[] = [
  {
    slug: 'legislatives-2024-t2',
    year: 2024,
    datasetSlugs: ['elections-legislatives-des-30-juin-et-7-juillet-2024-resultats-definitifs-du-2nd-tour'],
    searchQuery: 'élections législatives 2024 résultats définitifs 2nd tour',
    titlePattern: /l[ée]gislatives.*2024.*(2nd|second).*tour/i,
  },
  {
    slug: 'legislatives-2024-t1',
    year: 2024,
    datasetSlugs: ['elections-legislatives-des-30-juin-et-7-juillet-2024-resultats-definitifs-du-1er-tour'],
    searchQuery: 'élections législatives 2024 résultats définitifs 1er tour',
    titlePattern: /l[ée]gislatives.*2024.*(1er|premier).*tour/i,
  },
  {
    slug: 'europeennes-2024',
    year: 2024,
    datasetSlugs: ['resultats-des-elections-europeennes-du-9-juin-2024'],
    searchQuery: 'résultats élections européennes 9 juin 2024',
    titlePattern: /europ[ée]ennes.*2024/i,
  },
  {
    slug: 'presidentielle-2022-t2',
    year: 2022,
    datasetSlugs: ['election-presidentielle-des-10-et-24-avril-2022-resultats-definitifs-du-2nd-tour'],
    searchQuery: 'élection présidentielle 2022 résultats définitifs 2nd tour',
    titlePattern: /pr[ée]sidentielle.*2022.*(2nd|second).*tour/i,
  },
  {
    slug: 'presidentielle-2022-t1',
    year: 2022,
    datasetSlugs: ['election-presidentielle-des-10-et-24-avril-2022-resultats-definitifs-du-1er-tour'],
    searchQuery: 'élection présidentielle 2022 résultats définitifs 1er tour',
    titlePattern: /pr[ée]sidentielle.*2022.*(1er|premier).*tour/i,
  },
  {
    slug: 'legislatives-2022-t2',
    year: 2022,
    datasetSlugs: ['elections-legislatives-des-12-et-19-juin-2022-resultats-definitifs-du-second-tour'],
    searchQuery: 'élections législatives 2022 résultats définitifs second tour',
    titlePattern: /l[ée]gislatives.*2022.*(2nd|second).*tour/i,
  },
  {
    slug: 'legislatives-2022-t1',
    year: 2022,
    datasetSlugs: ['elections-legislatives-des-12-et-19-juin-2022-resultats-definitifs-du-premier-tour'],
    searchQuery: 'élections législatives 2022 résultats définitifs premier tour',
    titlePattern: /l[ée]gislatives.*2022.*(1er|premier).*tour/i,
  },
];

export function getElection(slug?: string | null): Election | null {
  if (!slug) return null;
  return elections.find((e) => e.slug === slug) ?? null;
}

export type GeoLevelSlug = 'commune' | 'circonscription' | 'departement' | 'region';

export type GeoLevel = {
  slug: GeoLevelSlug;
  /** Matches the resource title of that level's file. */
  pattern: RegExp;
  /** Matches the column holding the location label at that level. */
  labelPattern: RegExp;
  /** Matches the column holding the INSEE code at that level, when useful. */
  codePattern?: RegExp;
};

/** Most local first — also the fallback order when a level's file is missing. */
export const geoLevels: GeoLevel[] = [
  {
    slug: 'commune',
    pattern: /par[-_ ]communes?\b|subcom/i,
    labelPattern: /libell[ée].*commune/i,
  },
  {
    slug: 'circonscription',
    pattern: /circonscriptions?|cirlg/i,
    labelPattern: /libell[ée].*circonscription/i,
  },
  {
    slug: 'departement',
    pattern: /par[-_ ]d[ée]partements?\b|niveau-dpt/i,
    labelPattern: /libell[ée].*d[ée]partement/i,
    codePattern: /^code.*d[ée]partement/i,
  },
  {
    slug: 'region',
    pattern: /par[-_ ]r[ée]gions?\b|niveau-reg/i,
    labelPattern: /libell[ée].*r[ée]gion/i,
    codePattern: /^code.*r[ée]gion/i,
  },
];

export function getGeoLevel(slug?: string | null): GeoLevel | null {
  if (!slug) return null;
  return geoLevels.find((l) => l.slug === slug) ?? null;
}

/** Locate an election's dataset by slug, falling back to a catalog search. */
export async function getElectionDataset(election: Election): Promise<Dataset | null> {
  for (const slug of election.datasetSlugs) {
    const dataset = await getDataset(slug);
    if (dataset) return dataset;
  }
  const results = await searchDatasets({ q: election.searchQuery, pageSize: 5 });
  const match = results.data.find(
    (d) => election.titlePattern.test(d.title) && /r[ée]sultats/i.test(d.title),
  );
  return match ? getDataset(match.id) : null;
}

/** csv parses most reliably; txt last — 2022 txt files lose candidate blocks. */
const FORMAT_RANK = ['csv', 'xlsx', 'xls', 'txt'];

function levelResourceCandidates(dataset: Dataset, level: GeoLevel): DatasetResource[] {
  return dataset.resources
    .filter((r) => {
      const format = r.format?.toLowerCase() ?? '';
      if (!FORMAT_RANK.includes(format)) return false;
      if (/bureaux?[-_ ]de[-_ ]vote|burvot/i.test(r.title)) return false;
      return level.pattern.test(r.title);
    })
    .sort(
      (a, b) =>
        FORMAT_RANK.indexOf(a.format?.toLowerCase() ?? '') -
        FORMAT_RANK.indexOf(b.format?.toLowerCase() ?? ''),
    );
}

// ---------------------------------------------------------------------------
// Column layout detection
// ---------------------------------------------------------------------------

export type Turnout = {
  inscrits: number | null;
  votants: number | null;
  abstentions: number | null;
  blancs: number | null;
  nuls: number | null;
  exprimes: number | null;
  pctVotants: number | null;
  pctAbstentions: number | null;
};

export type CandidateScore = {
  /**
   * "Prénom Nom" for candidates, list label for European elections, bare
   * nuance code for the nuance-aggregated département files.
   */
  name: string;
  /** Compact display label: short list label or nuance when available. */
  shortName: string | null;
  nuance: string | null;
  votes: number | null;
  pctExpressed: number | null;
  elected: boolean;
  seats: number | null;
};

export type LocationResult = {
  label: string;
  /** Normalized INSEE code when the file carries one (département/région). */
  code: string | null;
  department: string | null;
  turnout: Turnout;
  candidates: CandidateScore[];
};

/** 2022 files use letter codes for overseas départements; 2024 uses INSEE. */
const OVERSEAS_LETTER_CODES: Record<string, string> = {
  ZA: '971',
  ZB: '972',
  ZC: '973',
  ZD: '974',
  ZM: '976',
};

/** "1" → "01", 1 → "01", "ZA" → "971"; keeps "2A", "69", "971", "ZZ" as-is. */
export function normalizeZoneCode(raw: unknown): string {
  const code = String(raw ?? '').trim().toUpperCase();
  if (OVERSEAS_LETTER_CODES[code]) return OVERSEAS_LETTER_CODES[code];
  return /^\d$/.test(code) ? `0${code}` : code;
}

/** "12 345", "12,3", 12.3 → number; anything else → null. */
function toNumber(value: unknown): number | null {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value !== 'string') return null;
  const parsed = Number.parseFloat(value.replace(/[\s ]/g, '').replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : null;
}

function findColumn(columns: string[], pattern: RegExp, exclude?: RegExp): string | null {
  return columns.find((c) => pattern.test(c) && !(exclude && exclude.test(c))) ?? null;
}

type CandidateBlock = {
  name?: string;
  firstName?: string;
  listLabel?: string;
  shortLabel?: string;
  nuance?: string;
  votes?: string;
  pctExpressed?: string;
  elected?: string;
  seats?: string;
};

/** Maps a base column name (index suffix removed) to its role in a block. */
function roleOf(base: string): keyof CandidateBlock | null {
  if (/^pr[ée]nom/i.test(base)) return 'firstName';
  if (/^nom/i.test(base)) return 'name';
  if (/libell[ée] abr[ée]g[ée]/i.test(base)) return 'shortLabel';
  if (/libell[ée] de (la )?liste/i.test(base)) return 'listLabel';
  if (/^nuance/i.test(base)) return 'nuance';
  if (/^voix$/i.test(base)) return 'votes';
  if (/voix\/exp/i.test(base)) return 'pctExpressed';
  if (/^[ée]lu/i.test(base)) return 'elected';
  if (/^si[èe]ges?/i.test(base)) return 'seats';
  return null;
}

type Layout = {
  labelColumn: string;
  codeColumn: string | null;
  departmentColumn: string | null;
  turnout: Record<keyof Turnout, string | null>;
  /** Wide-numbered layout: one block of column names per candidate index. */
  blocks?: CandidateBlock[];
  /** Positional layout: role of each column of a block, plus block boundaries. */
  positional?: { roles: (keyof CandidateBlock | null)[]; start: number; size: number };
};

export function detectLayout(columns: string[], level: GeoLevel): Layout | null {
  const labelColumn = findColumn(columns, level.labelPattern);
  if (!labelColumn) return null;

  const turnout: Layout['turnout'] = {
    inscrits: findColumn(columns, /^inscrits$/i),
    votants: findColumn(columns, /^votants$/i),
    abstentions: findColumn(columns, /^abstentions$/i),
    blancs: findColumn(columns, /^blancs$/i),
    nuls: findColumn(columns, /^nuls$/i),
    exprimes: findColumn(columns, /^exprim[ée]s$/i),
    pctVotants: findColumn(columns, /^% vot/i),
    pctAbstentions: findColumn(columns, /^% abs/i),
  };

  const layout: Layout = {
    labelColumn,
    codeColumn: level.codePattern ? findColumn(columns, level.codePattern) : null,
    departmentColumn: findColumn(columns, /libell[ée].*d[ée]partement/i),
    turnout,
  };

  // Wide-numbered: "Nom candidat 1", "Voix 12", "Libellé de liste 3"…
  const numbered = new Map<number, CandidateBlock>();
  for (const column of columns) {
    const match = column.match(/^(.*\S)\s+(\d+)$/);
    if (!match) continue;
    const role = roleOf(match[1]);
    if (!role) continue;
    const index = Number(match[2]);
    const block = numbered.get(index) ?? {};
    block[role] = column;
    numbered.set(index, block);
  }
  // Every election has at least two candidates: a layout describing fewer
  // blocks means a truncated file (2022 .txt files lose all blocks but the
  // first) and must be rejected rather than silently show one candidate.
  if (numbered.size > 0) {
    layout.blocks = [...numbered.entries()]
      .sort(([a], [b]) => a - b)
      .map(([, block]) => block)
      .filter((b) => b.votes && (b.name || b.listLabel || b.nuance));
    if (layout.blocks.length >= 2) return layout;
  }

  // Positional (2022): one named block, then "Unnamed: N" repeats. The block
  // starts at "N°Panneau" (commune files) or "Sexe" (département files).
  const starts = [
    columns.findIndex((c) => /panneau/i.test(c)),
    columns.findIndex((c) => /^sexe$/i.test(c)),
  ].filter((i) => i !== -1);
  const start = starts.length ? Math.min(...starts) : -1;
  const firstUnnamed = columns.findIndex((c) => /^unnamed/i.test(c));
  if (start !== -1) {
    const end = firstUnnamed === -1 ? columns.length : firstUnnamed;
    const roles = columns.slice(start, end).map(roleOf);
    const hasSecondBlock = columns.length >= start + 2 * roles.length;
    if (roles.includes('votes') && roles.includes('name') && hasSecondBlock) {
      layout.positional = { roles, start, size: roles.length };
      return layout;
    }
  }

  return null;
}

function blockToScore(values: Record<keyof CandidateBlock, unknown>): CandidateScore | null {
  // Some département files aggregate by nuance only — the nuance is the name.
  const rawName = values.listLabel ?? values.name ?? values.nuance;
  if (rawName === null || rawName === undefined || String(rawName).trim() === '') return null;
  const name = values.listLabel || !values.name
    ? String(rawName).trim()
    : [values.firstName, values.name].filter(Boolean).map((v) => String(v).trim()).join(' ');
  const votes = toNumber(values.votes);
  if (votes === null) return null;
  const shortLabel = values.shortLabel ? String(values.shortLabel).trim() : null;
  const nuance = values.nuance ? String(values.nuance).trim() : null;
  return {
    name,
    shortName: shortLabel ?? nuance,
    nuance,
    votes,
    pctExpressed: toNumber(values.pctExpressed),
    elected: /^(oui|true|[ée]lu)/i.test(String(values.elected ?? '')),
    seats: toNumber(values.seats),
  };
}

export function parseRow(row: Record<string, unknown>, layout: Layout): LocationResult {
  const read = (column: string | null) => (column ? toNumber(row[column]) : null);

  const candidates: CandidateScore[] = [];
  if (layout.blocks) {
    for (const block of layout.blocks) {
      const values = Object.fromEntries(
        Object.entries(block).map(([role, column]) => [role, row[column]]),
      ) as Record<keyof CandidateBlock, unknown>;
      const score = blockToScore(values);
      if (score) candidates.push(score);
    }
  } else if (layout.positional) {
    const columns = Object.keys(row).filter((c) => c !== '__id');
    const { roles, start, size } = layout.positional;
    for (let at = start; at + size <= columns.length; at += size) {
      const values = {} as Record<keyof CandidateBlock, unknown>;
      roles.forEach((role, offset) => {
        if (role) values[role] = row[columns[at + offset]];
      });
      const score = blockToScore(values);
      if (score) candidates.push(score);
    }
  }
  candidates.sort((a, b) => (b.votes ?? 0) - (a.votes ?? 0));

  return {
    label: String(row[layout.labelColumn] ?? ''),
    code: layout.codeColumn ? normalizeZoneCode(row[layout.codeColumn]) : null,
    department: layout.departmentColumn ? String(row[layout.departmentColumn] ?? '') || null : null,
    turnout: {
      inscrits: read(layout.turnout.inscrits),
      votants: read(layout.turnout.votants),
      abstentions: read(layout.turnout.abstentions),
      blancs: read(layout.turnout.blancs),
      nuls: read(layout.turnout.nuls),
      exprimes: read(layout.turnout.exprimes),
      pctVotants: read(layout.turnout.pctVotants),
      pctAbstentions: read(layout.turnout.pctAbstentions),
    },
    candidates,
  };
}

// ---------------------------------------------------------------------------
// Search
// ---------------------------------------------------------------------------

/** Location labels are capitalized ("Le Havre", "Saint-Étienne", "Rhône"). */
function normalizeLocation(input: string): string {
  return input
    .trim()
    .toLocaleLowerCase('fr-FR')
    .replace(/(^|[\s\-'])(\p{L})/gu, (_, sep, letter) => sep + letter.toLocaleUpperCase('fr-FR'));
}

export type ElectionResultsData = {
  electionSlug: string;
  requestedLevel: GeoLevelSlug;
  /** Differs from requestedLevel when that level's file was unavailable. */
  usedLevel: GeoLevelSlug;
  locations: LocationResult[];
  total?: number;
  resourceTitle: string;
  datasetPage: string;
};

const MAX_LOCATIONS = 8;

/**
 * Results of one election, filtered by location name at the requested
 * geographic level. Falls back to a broader level when the requested level's
 * file is missing or not parsed by the tabular API.
 * Returns null when no usable file could be located at any level.
 */
export async function getElectionResults(options: {
  election: Election;
  level: GeoLevelSlug;
  location: string;
  page?: number;
}): Promise<ElectionResultsData | null> {
  const dataset = await getElectionDataset(options.election);
  if (!dataset) return null;

  const requested = getGeoLevel(options.level) ?? geoLevels[0];
  const fallbackOrder = [requested, ...geoLevels.filter((l) => l.slug !== requested.slug)];

  for (const level of fallbackOrder) {
    for (const resource of levelResourceCandidates(dataset, level)) {
      // One unfiltered row to learn this file's column layout.
      const sample = await getTabularRows(resource.id, { pageSize: 1 });
      if (!sample || sample.columns.length === 0) continue;
      const layout = detectLayout(sample.columns, level);
      if (!layout) continue;

      const data = await getTabularRows(resource.id, {
        page: options.page ?? 1,
        pageSize: MAX_LOCATIONS,
        filters: { [`${layout.labelColumn}__contains`]: normalizeLocation(options.location) },
      });
      if (!data) continue;

      // "Lyon" also matches "Cognat-Lyonne": exact label matches go first.
      const query = normalizeLocation(options.location);
      const locations = data.rows
        .map((row) => parseRow(row, layout))
        .sort((a, b) => Number(b.label === query) - Number(a.label === query));

      return {
        electionSlug: options.election.slug,
        requestedLevel: requested.slug,
        usedLevel: level.slug,
        locations,
        total: data.total,
        resourceTitle: resource.title,
        datasetPage: dataset.page,
      };
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Nationwide map data
// ---------------------------------------------------------------------------

export type ElectionMapData = {
  electionSlug: string;
  /** The level actually served: région only when no département file works. */
  level: 'departement' | 'region';
  /** Keyed by normalized INSEE code. */
  zones: LocationResult[];
  resourceTitle: string;
  datasetPage: string;
};

const MAP_MAX_PAGES = 5;
const MAP_PAGE_SIZE = 50;

/**
 * Full-country results at département level (or région as a fallback) for
 * the choropleth map. Returns null when no usable file exists.
 */
export async function getElectionMapData(election: Election): Promise<ElectionMapData | null> {
  const dataset = await getElectionDataset(election);
  if (!dataset) return null;

  for (const slug of ['departement', 'region'] as const) {
    const level = getGeoLevel(slug)!;
    for (const resource of levelResourceCandidates(dataset, level)) {
      const sample = await getTabularRows(resource.id, { pageSize: 1 });
      if (!sample || sample.columns.length === 0) continue;
      const layout = detectLayout(sample.columns, level);
      if (!layout || !layout.codeColumn) continue;

      const rows: Record<string, unknown>[] = [];
      for (let page = 1; page <= MAP_MAX_PAGES; page++) {
        const data = await getTabularRows(resource.id, { page, pageSize: MAP_PAGE_SIZE });
        if (!data) break;
        rows.push(...data.rows);
        if (!data.total || rows.length >= data.total || data.rows.length < MAP_PAGE_SIZE) break;
      }
      if (rows.length === 0) continue;

      return {
        electionSlug: election.slug,
        level: slug,
        zones: rows.map((row) => parseRow(row, layout)),
        resourceTitle: resource.title,
        datasetPage: dataset.page,
      };
    }
  }
  return null;
}
