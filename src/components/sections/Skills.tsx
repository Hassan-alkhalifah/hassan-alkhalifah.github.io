import { useTranslation } from 'react-i18next';
import { BrainCircuit, Code2, Server, Smartphone, Terminal, type LucideIcon } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillIcon } from '../../data/skills';
import { pick } from '../../data/types';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { FadeIn } from '../ui/FadeIn';
import { Chip } from '../ui/Chip';

const ICONS: Record<SkillIcon, LucideIcon> = {
  Server,
  Code2,
  BrainCircuit,
  Terminal,
  Smartphone,
};

export function Skills() {
  const { t, i18n } = useTranslation();

  return (
    <Section id="skills" ghost={t('skills.eyebrow')}>
      <SectionHeading eyebrow={t('skills.eyebrow')} title={t('skills.heading')} />
      <FadeIn>
        <p className="mt-4 max-w-xl text-muted">{t('skills.subheading')}</p>
      </FadeIn>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((cat, i) => {
          const Icon = ICONS[cat.icon];
          return (
            <FadeIn key={cat.id} delay={i * 0.07}>
              <div className="glass h-full rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stroke text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-primary">
                    {pick(cat.label, i18n.language)}
                  </h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <Chip key={skill}>{skill}</Chip>
                  ))}
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
