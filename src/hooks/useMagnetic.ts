import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/**
 * Magnetic hover: the element eases toward the cursor while it is within
 * `radius` of the element's edge, then springs back. Returns a ref to attach to
 * the target. Disabled on coarse pointers (touch), where it has no meaning.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.35, radius = 90) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      if (frame) return; // throttle to one calc per frame
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const reach = radius + Math.max(rect.width, rect.height) / 2;
        if (Math.hypot(dx, dy) < reach) {
          xTo(dx * strength);
          yTo(dy * strength);
        } else {
          xTo(0);
          yTo(0);
        }
      });
    };
    const reset = () => {
      xTo(0);
      yTo(0);
    };

    window.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', reset);
    return () => {
      window.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', reset);
      if (frame) cancelAnimationFrame(frame);
      gsap.killTweensOf(el);
    };
  }, [strength, radius]);

  return ref;
}
