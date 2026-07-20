import { useRef } from 'react';
import { useScrollProgress } from '../../hooks/useScrollProgress';

/** Thin gradient progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useScrollProgress((p) => {
    const el = ref.current;
    if (!el) return;
    // Grow from the leading edge in both writing directions.
    el.style.transformOrigin = document.documentElement.dir === 'rtl' ? 'right' : 'left';
    el.style.transform = `scaleX(${p})`;
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-signature"
      style={{ transform: 'scaleX(0)' }}
    />
  );
}
