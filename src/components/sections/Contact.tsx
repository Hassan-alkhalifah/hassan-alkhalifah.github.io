import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Copy, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { SITE } from '../../data/site';
import { Section } from '../layout/Section';
import { Reveal } from '../ui/Reveal';
import { FadeIn } from '../ui/FadeIn';
import { Button } from '../ui/Button';

export function Contact() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable (insecure context) — the mailto link below still works.
    }
  };

  return (
    <Section id="contact" ghost={t('contact.eyebrow')}>
      <div className="relative mx-auto max-w-3xl text-center">
        <span className="text-scrim" aria-hidden="true" />
        <FadeIn>
          <span className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.28em] text-muted">
            <span className="h-px w-6 bg-signature" aria-hidden="true" />
            {t('contact.eyebrow')}
          </span>
        </FadeIn>

        <Reveal
          as="h2"
          text={t('contact.heading')}
          className="text-gradient text-legible mt-5 font-display font-bold leading-[0.98] text-[clamp(2.5rem,8vw,6rem)] rtl:leading-[1.35] rtl:[padding-block:0.12em]"
        />

        <FadeIn delay={0.15}>
          <p className="text-legible mx-auto mt-6 max-w-xl leading-relaxed text-primary/80">
            {t('contact.subheading')}
          </p>
        </FadeIn>

        <FadeIn delay={0.25}>
          <button
            type="button"
            onClick={copyEmail}
            aria-label={t('contact.emailAria')}
            className="group text-legible mt-10 inline-flex items-center gap-3 font-display text-2xl font-medium text-primary transition-colors hover:text-accent md:text-4xl"
          >
            {SITE.email}
            <span className="text-muted transition-colors group-hover:text-accent" aria-hidden="true">
              {copied ? <Check size={22} /> : <Copy size={22} />}
            </span>
          </button>
          <span role="status" aria-live="polite" className="sr-only">
            {copied ? t('contact.copied') : ''}
          </span>
        </FadeIn>

        <FadeIn delay={0.35}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href={SITE.cvPath} download magnetic ariaLabel={t('contact.downloadCV')}>
              <Download size={16} aria-hidden="true" />
              {t('contact.downloadCV')}
            </Button>
            <Button href={SITE.linkedin} external variant="ghost" magnetic>
              <LinkedinIcon size={16} />
              {t('contact.linkedin')}
            </Button>
            <Button href={SITE.github} external variant="ghost" magnetic>
              <GithubIcon size={16} />
              {t('contact.github')}
            </Button>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
