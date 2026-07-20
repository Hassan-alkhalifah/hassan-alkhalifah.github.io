import { useEffect } from 'react';
import { useSceneStore } from '../store/useSceneStore';

/**
 * Track prefers-reduced-motion and mirror it into the scene store. When true,
 * useQualityTier resolves to the "static" tier (canvas replaced by a poster).
 */
export function useReducedMotion(): void {
  const setReducedMotion = useSceneStore((s) => s.setReducedMotion);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [setReducedMotion]);
}
