import { useEffect } from 'react';
import { useSceneStore, type QualityTier } from '../store/useSceneStore';

/** navigator.deviceMemory is Chrome-only and missing from lib.dom types. */
interface NavigatorWithMemory extends Navigator {
  deviceMemory?: number;
}

/**
 * Auto-detect a starting quality tier from device signals:
 *   - Low:    deviceMemory < 4 GB, or <= 2 logical cores (weak hardware)
 *   - High:   desktop-class — fine pointer, >= 1024px, >= 8 GB (or unknown mem)
 *   - Medium: everything else (tablets, high-end phones)
 * prefers-reduced-motion is handled separately (→ static) in the hook below.
 */
export function detectAutoTier(): QualityTier {
  const nav = navigator as NavigatorWithMemory;
  const mem = nav.deviceMemory;
  const cores = nav.hardwareConcurrency ?? 4;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const width = window.innerWidth;

  if ((mem !== undefined && mem < 4) || cores <= 2) return 'low';
  if (!coarse && width >= 1024 && (mem === undefined || mem >= 8)) return 'high';
  return 'medium';
}

/**
 * Resolve the effective tier and push it to the store. The user's footer
 * override (tierMode) wins when set; otherwise the detected tier is used, with
 * reduced-motion forcing "static". The FPS monitor may later downgrade the auto
 * tier (see useFpsMonitor).
 */
export function useQualityTier(): void {
  const tierMode = useSceneStore((s) => s.tierMode);
  const reducedMotion = useSceneStore((s) => s.reducedMotion);
  const setTier = useSceneStore((s) => s.setTier);
  const setAutoTier = useSceneStore((s) => s.setAutoTier);

  useEffect(() => {
    const auto = detectAutoTier();
    setAutoTier(auto);

    if (tierMode !== 'auto') {
      setTier(tierMode);
    } else {
      setTier(reducedMotion ? 'static' : auto);
    }
  }, [tierMode, reducedMotion, setTier, setAutoTier]);
}
