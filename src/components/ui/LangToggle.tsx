import { useTranslation } from 'react-i18next';

/** "EN | ع" language pill. Switches i18next language (persisted by the detector). */
export function LangToggle() {
  const { i18n, t } = useTranslation();
  const isArabic = i18n.language.startsWith('ar');

  const toggle = () => {
    void i18n.changeLanguage(isArabic ? 'en' : 'ar');
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t('nav.switchLang')}
      className="inline-flex items-center gap-1.5 rounded-full border border-stroke px-3 py-1.5 text-sm font-medium transition-colors hover:border-accent"
    >
      <span className={isArabic ? 'text-muted' : 'text-primary'}>EN</span>
      <span className="text-muted/60" aria-hidden="true">
        |
      </span>
      <span className={`text-base leading-none ${isArabic ? 'text-primary' : 'text-muted'}`}>ع</span>
    </button>
  );
}
