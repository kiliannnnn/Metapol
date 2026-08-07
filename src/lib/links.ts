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
      label: 'Accueil',
      icon: 'home_outline',
    },
    {
      key: 'topics',
      href: getRelativeLocaleUrl(lang, "topics"),
      label: 'Sujets',
      icon: 'folder_outline',
    },
    {
      key: 'search',
      href: getRelativeLocaleUrl(lang, "search"),
      label: 'Rechercher',
      icon: 'search_outline',
    },
  ];
}
