import { useTranslation } from 'react-i18next';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { FadeIn } from '../ui/FadeIn';

interface Stat {
  value: string;
  label: string;
}

const STAT_ORDER = ['projects', 'platform', 'languages', 'graduate'] as const;

export function About() {
  const { t } = useTranslation();
  const stats = t('about.stats', { returnObjects: true }) as Record<string, Stat>;

  return (
    <Section id="about" ghost={t('about.eyebrow')}>
      <SectionHeading eyebrow={t('about.eyebrow')} title={t('about.heading')} />

      <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
        <FadeIn>
          <p className="text-lg leading-relaxed text-primary md:text-xl">{t('about.p1')}</p>
        </FadeIn>
        <div className="space-y-5">
          <FadeIn delay={0.1}>
            <p className="leading-relaxed text-muted">{t('about.p2')}</p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="leading-relaxed text-muted">{t('about.p3')}</p>
          </FadeIn>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STAT_ORDER.map((key, i) => {
          const stat = stats[key];
          return (
            <FadeIn key={key} delay={i * 0.08}>
              <div className="glass h-full rounded-2xl p-6">
                <div className="text-gradient font-display text-4xl font-bold tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-muted">{stat.label}</div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
