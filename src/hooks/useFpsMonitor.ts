import { useEffect } from 'react';
import { useSceneStore, type QualityTier } from '../store/useSceneStore';

/** One step down the quality ladder; null means "already at the floor". */
const DOWNGRADE: Record<QualityTier, QualityTier | null> = {
  high: 'medium',
  medium: 'low',
  low: null,
  static: null,
};

const WINDOW_FRAMES = 120; // ~2 seconds at 60fps
const FPS_FLOOR = 40;
const SUSTAINED_MS = 2000;

/**
 * Adaptive FPS monitor. Samples frame times over a rolling ~2s window; if the
 * average dips below 40fps for 2 continuous seconds, it drops one quality tier.
 * Only active while tierMode is "auto" (a manual override is respected) and only
 * ever downgrades — never oscillates back up. Browsers pause rAF in hidden tabs,
 * so a backgrounded tab can't trigger a false downgrade.
 */
export function useFpsMonitor(): void {
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let belowSince: number | null = null;
    const fpsSamples: number[] = [];

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (dt > 0) {
        fpsSamples.push(1000 / dt);
        if (fpsSamples.length > WINDOW_FRAMES) fpsSamples.shift();
      }

      const { tierMode, tier, ready, setTier, setAutoTier } = useSceneStore.getState();
      if (ready && tierMode === 'auto' && fpsSamples.length >= WINDOW_FRAMES / 2) {
        const avg = fpsSamples.reduce((a, b) => a + b, 0) / fpsSamples.length;
        if (avg < FPS_FLOOR) {
          if (belowSince === null) {
            belowSince = now;
          } else if (now - belowSince >= SUSTAINED_MS) {
            const next = DOWNGRADE[tier];
            if (next) {
              setTier(next);
              setAutoTier(next);
            }
            fpsSamples.length = 0;
            belowSince = null;
          }
        } else {
          belowSince = null;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
}
