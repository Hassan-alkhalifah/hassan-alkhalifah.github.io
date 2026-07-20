import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/nav';
import { SITE } from '../../data/site';
import { useSceneStore } from '../../store/useSceneStore';
import { scrollToSection, scrollToTop } from '../../hooks/useLenis';
import { Button } from '../ui/Button';
import { LangToggle } from '../ui/LangToggle';

function OpenToWorkBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-stroke bg-panel/60 px-3 py-1.5 text-xs font-medium text-primary">
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-70" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
      </span>
      {label}
    </span>
  );
}

export function Navbar() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  // Boolean selectors: Navbar re-renders only when these flip, not every frame.
  const scrolled = useSceneStore((s) => s.scroll > 0.01);
  const active = useSceneStore((s) => s.activeSection);

  const go = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'glass border-b border-stroke' : 'border-b border-transparent'
      }`}
      style={{ height: 'var(--nav-height)' }}
    >
      <nav className="content-max flex h-full items-center justify-between gap-4">
        <button
          type="button"
          onClick={scrollToTop}
          className="text-gradient font-display text-2xl font-bold tracking-tight"
          aria-label={SITE.name}
        >
          {SITE.initials}
        </button>

        <ul className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => go(item.id)}
                className={`relative text-sm transition-colors hover:text-primary ${
                  active === item.id ? 'text-primary' : 'text-muted'
                }`}
              >
                {t(item.key)}
                {active === item.id ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-1.5 left-0 h-px w-full bg-signature"
                  />
                ) : null}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <OpenToWorkBadge label={t('nav.openToWork')} />
          <LangToggle />
          <Button href={SITE.cvPath} download magnetic ariaLabel={t('nav.downloadCV')}>
            <Download size={16} aria-hidden="true" />
            {t('nav.downloadCV')}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke text-primary md:hidden"
          aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="glass absolute inset-x-0 top-full border-b border-stroke md:hidden"
          >
            <ul className="content-max flex flex-col gap-1 py-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => go(item.id)}
                    className={`w-full rounded-lg px-3 py-3 text-start text-base transition-colors hover:bg-elevated ${
                      active === item.id ? 'text-primary' : 'text-muted'
                    }`}
                  >
                    {t(item.key)}
                  </button>
                </li>
              ))}
              <li className="mt-3 flex items-center justify-between gap-3 px-3">
                <OpenToWorkBadge label={t('nav.openToWork')} />
                <LangToggle />
              </li>
              <li className="mt-2 px-3">
                <Button href={SITE.cvPath} download ariaLabel={t('nav.downloadCV')}>
                  <Download size={16} aria-hidden="true" />
                  {t('nav.downloadCV')}
                </Button>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
