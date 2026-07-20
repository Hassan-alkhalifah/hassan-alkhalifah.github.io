import { useEffect, useState, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { useReducedMotion } from 'framer-motion';
import { ExternalLink, Lock } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import type { Project } from '../../data/projects';
import { pick } from '../../data/types';
import { GlassCard } from '../ui/GlassCard';
import { Chip } from '../ui/Chip';
import { Button } from '../ui/Button';

type Fit = 'cover' | 'contain';

/** Stable per-slug hue offset so each gradient placeholder looks different. */
function hueFor(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) % 360;
  return h;
}

function GradientPlaceholder({ slug, title }: { slug: string; title: string }) {
  const initials = title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
  return (
    <div
      className="project-gradient absolute inset-0"
      style={{ '--phue': `${hueFor(slug)}deg` } as CSSProperties}
      aria-hidden="true"
    >
      <div className="blueprint-grid absolute inset-0 opacity-[0.06]" />
      <span className="ghost-type absolute bottom-3 text-6xl opacity-25 ltr:right-5 rtl:left-5">
        {initials}
      </span>
    </div>
  );
}

/**
 * Auto-advancing image gallery. One image renders static; multiple images
 * slide horizontally every few seconds with dot controls. The track is forced
 * to LTR so the slide direction is consistent in both reading directions;
 * auto-advance pauses on hover and is disabled under reduced motion.
 */
function ImageSlider({ images, alt, fit }: { images: string[]; alt: string; fit: Fit }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const objectFit = fit === 'contain' ? 'object-contain p-6' : 'object-cover';

  useEffect(() => {
    if (reduce || paused || images.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % images.length), 3200);
    return () => window.clearInterval(id);
  }, [images.length, reduce, paused]);

  return (
    <div
      dir="ltr"
      className="absolute inset-0 overflow-hidden"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div
        className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={images.length > 1 ? `${alt} — ${i + 1}` : alt}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.visibility = 'hidden';
            }}
            className={`h-full w-full flex-none ${objectFit}`}
          />
        ))}
      </div>

      {images.length > 1 ? (
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show image ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-5 bg-accent' : 'w-1.5 bg-primary/40 hover:bg-primary/70'
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function ProjectMedia({
  slug,
  title,
  images,
  fit,
  featured,
}: {
  slug: string;
  title: string;
  images: string[];
  fit: Fit;
  featured: boolean;
}) {
  const hasImages = images.length > 0;
  return (
    <div
      className={`relative overflow-hidden rounded-xl ${featured ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}
    >
      {hasImages ? (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 120% at 25% 15%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 55%), var(--bg-elevated)',
          }}
        />
      ) : (
        <GradientPlaceholder slug={slug} title={title} />
      )}
      {hasImages ? <ImageSlider images={images} alt={title} fit={fit} /> : null}
    </div>
  );
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const { t, i18n } = useTranslation();

  const media = (
    <ProjectMedia
      slug={project.slug}
      title={project.title}
      images={project.images ?? []}
      fit={project.imageFit ?? 'cover'}
      featured={featured}
    />
  );

  const body = (
    <div>
      {featured ? <Chip variant="accent">{t('projects.featured')}</Chip> : null}
      <h3 className="mt-3 font-display text-2xl font-semibold text-primary">{project.title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{pick(project.pitch, i18n.language)}</p>

      <div className="mt-4">
        <span className="text-xs uppercase tracking-[0.18em] text-muted">{t('projects.role')}</span>
        <p className="mt-1 text-sm text-primary/90">{pick(project.role, i18n.language)}</p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {project.live ? (
          <Button href={project.live} external variant={featured ? 'primary' : 'ghost'}>
            <ExternalLink size={15} aria-hidden="true" />
            {t('projects.viewLive')}
          </Button>
        ) : null}
        {project.repo ? (
          <Button href={project.repo} external variant="ghost">
            <GithubIcon size={15} />
            {t('projects.viewCode')}
          </Button>
        ) : (
          <Chip variant="disabled" title={t('projects.codeOnRequest')}>
            <Lock size={12} aria-hidden="true" />
            {t('projects.codeOnRequest')}
          </Chip>
        )}
      </div>
    </div>
  );

  return (
    <GlassCard tilt className={featured ? 'p-6 md:p-8' : 'p-6'}>
      {featured ? (
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          {media}
          {body}
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {media}
          {body}
        </div>
      )}
    </GlassCard>
  );
}
