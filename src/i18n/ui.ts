import { en } from './locales/en';
import { fr } from './locales/fr';
export { routes } from './routes';

export const languages = {
  en: 'English',
  fr: 'Français',
};

export const defaultLang = 'en';

export const showDefaultLang = false;

export const ui = {
  en,
  fr,
} as const;
