import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-linked parallax via GSAP ScrollTrigger (scrub). Moves the element with
 * translate only (yPercent), never top/margin, so it stays on the compositor.
 * `factor` is the depth: larger = more travel (slower-feeling layer). Skipped
 * under prefers-reduced-motion, where layers simply hold still.
 */
export function useParallax<T extends HTMLElement>(factor = 0.4) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const travel = factor * 50;
    const tween = gsap.fromTo(
      el,
      { yPercent: -travel },
      {
        yPercent: travel,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [factor]);

  return ref;
}
