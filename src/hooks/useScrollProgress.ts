import { useEffect, useRef } from 'react';
import { useSceneStore } from '../store/useSceneStore';

/**
 * Runs `onFrame` with the latest 0..1 scroll progress on every animation frame,
 * WITHOUT triggering React re-renders. Use it for cheap DOM effects (e.g. the
 * top progress bar) that would otherwise re-render a component 60×/second.
 */
export function useScrollProgress(onFrame: (progress: number) => void): void {
  const cbRef = useRef(onFrame);
  cbRef.current = onFrame;

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      cbRef.current(useSceneStore.getState().scroll);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
}
