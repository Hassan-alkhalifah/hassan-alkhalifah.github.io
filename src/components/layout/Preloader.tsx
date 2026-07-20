import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useSceneStore } from '../../store/useSceneStore';
import { SITE } from '../../data/site';

/**
 * Percentage-counter preloader over the void, exiting with an upward curtain
 * wipe. Progress eases toward 100 but never completes until web fonts are ready
 * (so the hero doesn't pop from a fallback face) and a short minimum has passed.
 * On completion it flips the scene to "ready".
 */
export function Preloader() {
  const { t } = useTranslation();
  const setReady = useSceneStore((s) => s.setReady);
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Hand off from the inline HTML loader.
    document.getElementById('initial-loader')?.style.setProperty('display', 'none');

    const start = performance.now();
    let fontsReady = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => (fontsReady = true)).catch(() => (fontsReady = true));
    } else {
      fontsReady = true;
    }

    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      // Complete when fonts are ready (after a short minimum) OR after a hard
      // 3.5s cap, so the preloader can never hang if fonts.ready is slow/never fires.
      const cap =
        (fontsReady && elapsed > 700) || elapsed > 3500
          ? 100
          : Math.min(92, (elapsed / 1500) * 100);
      setPct((prev) => {
        const next = prev + (cap - prev) * 0.12;
        return next > 99.4 ? 100 : next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (pct >= 100 && !done) {
      setDone(true);
      const id = window.setTimeout(() => setReady(true), 300);
      return () => window.clearTimeout(id);
    }
    return undefined;
  }, [pct, done, setReady]);

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          className="fixed inset-0 flex flex-col items-center justify-center bg-void"
          style={{ zIndex: 100 }}
          initial={{ opacity: 1 }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="mb-6 font-display text-sm uppercase tracking-[0.4em] text-muted">
            {SITE.initials}
          </span>
          <div className="text-gradient font-display text-[clamp(3rem,12vw,7rem)] font-bold tabular-nums">
            {Math.round(pct)}
          </div>
          <div className="mt-6 h-px w-56 max-w-[70vw] overflow-hidden bg-stroke">
            <div className="h-full bg-signature" style={{ width: `${pct}%` }} />
          </div>
          <span className="mt-4 text-xs uppercase tracking-[0.3em] text-muted">
            {t('preloader.loading')}
          </span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
