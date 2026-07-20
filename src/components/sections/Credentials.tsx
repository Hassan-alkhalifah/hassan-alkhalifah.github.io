import { useTranslation } from 'react-i18next';
import { BadgeCheck } from 'lucide-react';
import { CERTIFICATIONS, LANGUAGES } from '../../data/experience';
import { pick } from '../../data/types';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { FadeIn } from '../ui/FadeIn';

export function Credentials() {
  const { t, i18n } = useTranslation();

  return (
    <Section id="certifications" ghost={t('certs.eyebrow')}>
      <SectionHeading eyebrow={t('certs.eyebrow')} title={t('certs.heading')} />

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <FadeIn>
          <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            {t('certs.certifications')}
          </h3>
          <div className="mt-5 flex flex-wrap gap-3">
            {CERTIFICATIONS.map((cert) => (
              <span
                key={cert}
                className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-primary"
              >
                <BadgeCheck size={15} className="text-accent" aria-hidden="true" />
                {cert}
              </span>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            {t('certs.languages')}
          </h3>
          <ul className="mt-5 space-y-3">
            {LANGUAGES.map((lang) => (
              <li
                key={lang.name.en}
                className="glass flex items-center justify-between rounded-xl px-4 py-3"
              >
                <span className="font-medium text-primary">{pick(lang.name, i18n.language)}</span>
                <span className="text-sm text-muted">{pick(lang.level, i18n.language)}</span>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </Section>
  );
}
