/**
 * Shared content types. Structured records (projects, skills, timeline) carry
 * their own bilingual copy inline as { en, ar } so that adding an item means
 * editing a single array — nothing else. UI-chrome copy (nav, buttons, section
 * prose) lives in src/i18n/*.json instead.
 */

export type Locale = 'en' | 'ar';

export interface Localized {
  en: string;
  ar: string;
}

/** Normalize an i18next language tag (e.g. "en-US", "ar") to our two locales. */
export function toLocale(lang: string): Locale {
  return lang.toLowerCase().startsWith('ar') ? 'ar' : 'en';
}

/** Pick the right string from a Localized value for the active language tag. */
export function pick(value: Localized, lang: string): string {
  return value[toLocale(lang)];
}
