import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSceneStore } from '../store/useSceneStore';

gsap.registerPlugin(ScrollTrigger);

// Module-level handle so nav links / footer can drive smooth scroll without
// prop-drilling the instance through the tree.
let lenis: Lenis | null = null;

// Offset scroll targets by the sticky navbar height (see --nav-height token).
const NAV_OFFSET = -72;

/**
 * Set up Lenis smooth scrolling and drive it from GSAP's single ticker so Lenis,
 * ScrollTrigger, and any GSAP tweens all advance on the same clock (the
 * recommended integration — avoids double rAF loops and scroll desync). Each
 * scroll frame publishes normalized progress (0..1) to the scene store.
 */
export function useLenis(): void {
  const setScroll = useSceneStore((s) => s.setScroll);

  useEffect(() => {
    const instance = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenis = instance;

    const onScroll = () => {
      setScroll(instance.progress);
      ScrollTrigger.update();
    };
    instance.on('scroll', onScroll);

    const raf = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      instance.off('scroll', onScroll);
      gsap.ticker.remove(raf);
      instance.destroy();
      lenis = null;
    };
  }, [setScroll]);
}

/** Smooth-scroll to a section by id (used by the navbar and CTAs). */
export function scrollToSection(id: string): void {
  lenis?.scrollTo(`#${id}`, { offset: NAV_OFFSET, duration: 1.2 });
}

/** Smooth-scroll back to the top (footer "back to top"). */
export function scrollToTop(): void {
  lenis?.scrollTo(0, { duration: 1.2 });
}
