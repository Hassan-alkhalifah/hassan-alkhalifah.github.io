import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { TIMELINE } from '../../data/experience';
import { pick } from '../../data/types';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { FadeIn } from '../ui/FadeIn';

export function Timeline() {
  const { t, i18n } = useTranslation();
  const reduce = useReducedMotion();

  return (
    <Section id="experience" ghost={t('timeline.eyebrow')}>
      <SectionHeading eyebrow={t('timeline.eyebrow')} title={t('timeline.heading')} />

      <div className="relative mt-12">
        {/* Static rail + gradient overlay that draws in from the top on scroll. */}
        <div className="absolute bottom-0 top-0 w-px bg-stroke ltr:left-[7px] rtl:right-[7px]" />
        <motion.div
          className="absolute top-0 w-px origin-top bg-signature ltr:left-[7px] rtl:right-[7px]"
          style={{ bottom: 0 }}
          initial={{ scaleY: reduce ? 1 : 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />

        <ul className="space-y-10">
          {TIMELINE.map((entry, i) => (
            <li key={entry.id} className="relative ltr:pl-10 rtl:pr-10">
              <span className="absolute top-1 h-[15px] w-[15px] rounded-full border-2 border-accent bg-void ltr:left-0 rtl:right-0" />
              <FadeIn delay={i * 0.1}>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                    {entry.kind === 'education' ? t('timeline.education') : t('timeline.experience')}
                  </span>
                  <span className="text-xs text-muted">{pick(entry.period, i18n.language)}</span>
                </div>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-primary">
                  {pick(entry.title, i18n.language)}
                </h3>
                <p className="text-[color:var(--accent-2)]">{pick(entry.org, i18n.language)}</p>
                <p className="mt-2 max-w-2xl leading-relaxed text-muted">
                  {pick(entry.detail, i18n.language)}
                </p>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
