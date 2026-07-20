import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './en.json';
import ar from './ar.json';

export const SUPPORTED_LNGS = ['en', 'ar'] as const;
export type SupportedLng = (typeof SUPPORTED_LNGS)[number];

export const resources = {
  en: { translation: en },
  ar: { translation: ar },
} as const;

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    supportedLngs: SUPPORTED_LNGS as unknown as string[],
    // Treat "en-US", "ar-SA", etc. as their base language.
    nonExplicitSupportedLngs: true,
    load: 'languageOnly',
    detection: {
      // Persisted choice wins; otherwise fall back to the browser language.
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: 'lang',
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false, // React already escapes
    },
  });

export default i18n;
