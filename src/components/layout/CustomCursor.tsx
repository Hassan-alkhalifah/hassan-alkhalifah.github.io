import { useEffect, useRef } from 'react';

const INTERACTIVE = 'a,button,[role="button"],input,textarea,select,[data-interactive]';

/**
 * Custom cyan ring cursor. Eases toward the pointer, grows and fills over
 * interactive elements (inverting via mix-blend-mode), and shrinks on press.
 * Mounted only on fine-pointer, hover-capable devices — never on touch.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const ring = ringRef.current;
    if (!ring) return;

    document.body.classList.add('custom-cursor-active');
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const target = e.target as Element | null;
      ring.classList.toggle('is-active', !!target?.closest?.(INTERACTIVE));
    };
    const onDown = () => ring.classList.add('is-down');
    const onUp = () => ring.classList.remove('is-down');

    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      ring.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  return <div ref={ringRef} aria-hidden="true" className="cursor-ring" />;
}
