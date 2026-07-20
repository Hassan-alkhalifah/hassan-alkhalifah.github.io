import { useEffect } from 'react';
import { useSceneStore } from '../store/useSceneStore';

/**
 * Tracks which section is closest to the top-center band of the viewport and
 * writes its id to the store (used for navbar highlighting). Uses a single
 * IntersectionObserver rather than a scroll listener, so it costs nothing while
 * idle. `ids` must be a stable reference.
 */
export function useActiveSection(ids: readonly string[]): void {
  const setActiveSection = useSceneStore((s) => s.setActiveSection);

  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { threshold: [0.12, 0.3, 0.6], rootMargin: '-30% 0px -50% 0px' },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids, setActiveSection]);
}
