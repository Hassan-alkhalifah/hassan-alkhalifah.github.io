import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Download, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { SITE } from '../../data/site';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { FadeIn } from '../ui/FadeIn';
import { scrollToSection } from '../../hooks/useLenis';

function Social({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stroke bg-panel/40 text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {children}
    </a>
  );
}

export function Hero() {
  const { t, i18n } = useTranslation();
  const name = i18n.language.startsWith('ar') ? SITE.nameAr : SITE.name;

  return (
    <section
      id="hero"
      className="content-max relative flex min-h-[100svh] flex-col justify-center pb-24 pt-28"
    >
      {/* Text group with a dark scrim behind it so it stays readable over the
          bright particle field. self-start keeps the scrim hugging the text in
          both LTR and RTL. */}
      <div className="relative max-w-full self-start">
        <span className="text-scrim" aria-hidden="true" />

        <FadeIn>
          <span className="inline-flex items-center gap-2 rounded-full border border-stroke bg-panel/60 px-3.5 py-1.5 text-xs font-medium text-primary">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            {t('nav.openToWork')}
          </span>
        </FadeIn>

        <Reveal
          as="h1"
          text={name}
          className="text-gradient text-legible mt-6 font-display font-bold leading-[0.95] text-[clamp(2.75rem,10vw,9rem)] rtl:leading-[1.4] rtl:[padding-block:0.12em]"
        />

        <FadeIn delay={0.15} className="mt-6 max-w-2xl">
          <p className="text-legible text-balance text-lg text-primary/90 md:text-xl">
            {t('hero.headline')}
          </p>
        </FadeIn>

        <FadeIn delay={0.25}>
          <p className="text-legible mt-5 inline-flex items-center gap-2 text-sm text-muted">
            <MapPin size={15} aria-hidden="true" />
            {t('hero.location')}
          </p>
        </FadeIn>

        <FadeIn delay={0.35}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href={SITE.cvPath} download magnetic ariaLabel={t('hero.downloadCV')}>
              <Download size={16} aria-hidden="true" />
              {t('hero.downloadCV')}
            </Button>
            <Button variant="ghost" magnetic onClick={() => scrollToSection('projects')}>
              {t('hero.viewProjects')}
              <ArrowRight size={16} aria-hidden="true" className="rtl:-scale-x-100" />
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.45}>
          <div className="mt-10 flex items-center gap-3">
            <Social href={`mailto:${SITE.email}`} label={t('contact.copyEmail')}>
              <Mail size={18} aria-hidden="true" />
            </Social>
            <Social href={SITE.linkedin} label={t('contact.linkedin')}>
              <LinkedinIcon size={18} />
            </Social>
            <Social href={SITE.github} label={t('contact.github')}>
              <GithubIcon size={18} />
            </Social>
          </div>
        </FadeIn>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label={t('hero.scrollHint')}
        className="absolute inset-x-0 bottom-8 mx-auto flex w-fit flex-col items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        {t('hero.scrollHint')}
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} aria-hidden="true" />
        </motion.span>
      </motion.button>
    </section>
  );
}
