import { useTranslation } from 'react-i18next';
import { PROJECTS } from '../../data/projects';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { FadeIn } from '../ui/FadeIn';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  const { t } = useTranslation();
  const featured = PROJECTS.find((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <Section id="projects" ghost={t('projects.eyebrow')}>
      <SectionHeading eyebrow={t('projects.eyebrow')} title={t('projects.heading')} />
      <FadeIn>
        <p className="mt-4 max-w-xl text-muted">{t('projects.subheading')}</p>
      </FadeIn>

      {featured ? (
        <div className="mt-12">
          <FadeIn>
            <ProjectCard project={featured} featured />
          </FadeIn>
        </div>
      ) : null}

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((project, i) => (
          <FadeIn key={project.slug} delay={i * 0.08}>
            <ProjectCard project={project} />
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
