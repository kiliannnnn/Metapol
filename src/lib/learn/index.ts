import { institutions } from './content/institutions';
import { elections } from './content/elections';
import { lois } from './content/lois';
import { budget } from './content/budget';
import { viePolitique } from './content/vie-politique';
import type { LearnArticle, Localized } from './types';

export { glossaire } from './content/glossaire';
export type { LearnArticle, ArticleSection, GlossaryTerm, Localized } from './types';

/** All learn articles, in reading order. */
export const learnArticles: LearnArticle[] = [
  institutions,
  elections,
  lois,
  budget,
  viePolitique,
];

export function getArticle(slug?: string | null): LearnArticle | null {
  if (!slug) return null;
  return learnArticles.find((a) => a.slug === slug) ?? null;
}

/** Pick the right language of a Localized string. */
export function loc(value: Localized | undefined, lang: string): string {
  if (!value) return '';
  return lang === 'fr' ? value.fr : value.en;
}
