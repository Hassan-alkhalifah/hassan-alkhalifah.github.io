import { lazy, Suspense, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSceneStore } from './store/useSceneStore';
import { useLenis } from './hooks/useLenis';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useQualityTier } from './hooks/useQualityTier';
import { useFpsMonitor } from './hooks/useFpsMonitor';
import { useActiveSection } from './hooks/useActiveSection';
import { SECTION_IDS } from './data/nav';

import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Preloader } from './components/layout/Preloader';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { CustomCursor } from './components/layout/CustomCursor';
import { StaticBackdrop } from './components/three/StaticBackdrop';

import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Timeline } from './components/sections/Timeline';
import { Credentials } from './components/sections/Credentials';
import { Contact } from './components/sections/Contact';

// The three.js scene is code-split so first paint never waits on the WebGL bundle.
const Scene = lazy(() => import('./components/three/Scene').then((m) => ({ default: m.Scene })));

export function App() {
  const { t, i18n } = useTranslation();
  const tier = useSceneStore((s) => s.tier);

  // Global side-effect hooks (order-independent).
  useReducedMotion();
  useQualityTier();
  useFpsMonitor();
  useLenis();
  useActiveSection(SECTION_IDS);

  // Keep <html lang/dir> in sync with the active language, then let ScrollTrigger
  // recompute positions after the RTL/LTR layout flip.
  useEffect(() => {
    const lng = i18n.language.startsWith('ar') ? 'ar' : 'en';
    document.documentElement.lang = lng;
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
    const id = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(id);
  }, [i18n.language]);

  // Pointer parallax → store (rAF-throttled, skipped on touch).
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const setPointer = useSceneStore.getState().setPointer;
    let frame = 0;
    let px = 0;
    let py = 0;
    const onMove = (e: PointerEvent) => {
      px = (e.clientX / window.innerWidth) * 2 - 1;
      py = (e.clientY / window.innerHeight) * 2 - 1;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setPointer(px, py);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <Preloader />
      <ScrollProgress />
      <CustomCursor />

      {tier === 'static' ? (
        <StaticBackdrop />
      ) : (
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      )}

      <a href="#main" className="skip-link">
        {t('a11y.skipToContent')}
      </a>
      <Navbar />

      {/* Keyed by language so switching EN/AR fades the content in (a soft
          crossfade, never a hard reload). */}
      <motion.main
        id="main"
        key={i18n.language}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
        style={{ zIndex: 10 }}
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Credentials />
        <Contact />
      </motion.main>

      <Footer />
    </>
  );
}
