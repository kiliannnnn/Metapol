import { getRelativeLocaleUrl } from 'astro:i18n';

export type NavLink = {
  key: string;
  href: string;
  label: string;
  icon: string;
};

export function getNavLinks(lang: string, t: (k: any) => string, tRoute: (r: any) => string): NavLink[] {
  return [
    {
      key: 'home',
      href: getRelativeLocaleUrl(lang, ""),
      label: t('nav.home'),
      icon: 'home_outline',
    },
    {
      key: 'learn',
      href: getRelativeLocaleUrl(lang, tRoute('learn')),
      label: t('nav.learn'),
      icon: 'book_outline',
    },
    {
      key: 'explore',
      href: getRelativeLocaleUrl(lang, tRoute('explore')),
      label: t('nav.explore'),
      icon: 'ballot_outline',
    },
    {
      key: 'officials',
      href: getRelativeLocaleUrl(lang, tRoute('officials')),
      label: t('nav.officials'),
      icon: 'person_outline',
    },
    {
      key: 'elections',
      href: getRelativeLocaleUrl(lang, tRoute('elections')),
      label: t('nav.elections'),
      icon: 'ballot_outline',
    },
    {
      key: 'assistant',
      href: getRelativeLocaleUrl(lang, tRoute('assistant')),
      label: t('nav.assistant'),
      icon: 'chat_outline',
    },
    {
      key: 'about',
      href: getRelativeLocaleUrl(lang, tRoute('about')),
      label: t('nav.about'),
      icon: 'about_outline',
    },
    {
      key: 'contact',
      href: getRelativeLocaleUrl(lang, tRoute('contact')),
      label: t('nav.contact'),
      icon: 'letter_outline',
    },
  ];
}
