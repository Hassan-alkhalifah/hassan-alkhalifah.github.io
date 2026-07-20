import { useTranslation } from 'react-i18next';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { SITE } from '../../data/site';
import { scrollToTop } from '../../hooks/useLenis';
import { QualityToggle } from '../ui/QualityToggle';

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-stroke">
      <div className="content-max flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-primary">{t('footer.tagline')}</p>
          <p className="mt-1 text-xs text-muted">
            © {year} {SITE.name}. {t('footer.rights')}
          </p>
        </div>

        <QualityToggle />

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${SITE.email}`}
            aria-label={t('contact.copyEmail')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <Mail size={16} aria-hidden="true" />
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={t('contact.linkedin')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <LinkedinIcon size={16} />
          </a>
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={t('contact.github')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <GithubIcon size={16} />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t('footer.backToTop')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
