/**
 * Content model for the "Learn" (Comprendre) section.
 *
 * Articles are plain TypeScript data so they ship with the build, need no CMS,
 * and stay fully bilingual. Body text is plain prose: paragraphs are separated
 * by blank lines ("\n\n"); no markdown is rendered.
 */

export type Localized = { en: string; fr: string };

export type TextSection = {
  kind: 'text';
  title?: Localized;
  /** Paragraphs separated by "\n\n". */
  body: Localized;
};

/** Short key figures / facts displayed as a compact grid. */
export type FactsSection = {
  kind: 'facts';
  title?: Localized;
  items: { label: Localized; value: Localized }[];
};

/** An ordered process (e.g. how a bill becomes law), displayed as a timeline. */
export type StepsSection = {
  kind: 'steps';
  title?: Localized;
  intro?: Localized;
  steps: { title: Localized; body: Localized }[];
};

/** Deep links into the data explorer, one per data.gouv.fr search query. */
export type DatasetsSection = {
  kind: 'datasets';
  title?: Localized;
  intro?: Localized;
  queries: { label: Localized; query: string }[];
};

export type ArticleSection = TextSection | FactsSection | StepsSection | DatasetsSection;

export type LearnArticle = {
  /** URL slug, shared by both locales (e.g. "institutions"). */
  slug: string;
  /** Decorative emoji for cards and headers. */
  emoji: string;
  title: Localized;
  /** One or two sentences shown on cards and as the article lede. */
  summary: Localized;
  sections: ArticleSection[];
};

export type GlossaryTerm = {
  /** The term itself, in each language (e.g. { fr: "Motion de censure", en: "Motion of no confidence" }). */
  term: Localized;
  definition: Localized;
};
