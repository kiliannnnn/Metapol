/**
 * Curated entry points into the data.gouv.fr catalog.
 *
 * Each topic maps to a full-text search query against the dataset catalog, so
 * nothing here breaks if data.gouv.fr reorganizes its datasets. Titles and
 * descriptions live in the i18n locale files under `topic.<slug>.*`.
 */

export type Topic = {
  slug: string;
  /** Full-text query sent to the data.gouv.fr dataset search. */
  query: string;
  /** Decorative emoji shown on the topic card. */
  emoji: string;
};

export const topics: Topic[] = [
  { slug: 'elections', query: 'résultats élections', emoji: '🗳️' },
  { slug: 'elus', query: 'répertoire national des élus', emoji: '👥' },
  { slug: 'parlement', query: 'assemblée nationale sénat', emoji: '🏛️' },
  { slug: 'budget', query: "budget de l'état loi de finances", emoji: '💶' },
  { slug: 'collectivites', query: 'comptes des collectivités territoriales', emoji: '🏘️' },
  { slug: 'vie-politique', query: 'financement partis politiques comptes de campagne', emoji: '📊' },
];

export default topics;
