import { useRef, type ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  /** Enable pointer-driven 3D tilt with a moving specular highlight. */
  tilt?: boolean;
  maxTilt?: number;
}

/**
 * Frosted glass panel. With `tilt`, it rotates toward the cursor (capped at
 * maxTilt degrees) and a specular highlight tracks the pointer. Tilt is skipped
 * for touch pointers, and the transform resets on leave.
 */
export function GlassCard({ children, className = '', tilt = false, maxTilt = 8 }: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el || frame.current) return;
    const { clientX, clientY } = e;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const rect = el.getBoundingClientRect();
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      el.style.setProperty('--rx', `${(0.5 - py) * 2 * maxTilt}deg`);
      el.style.setProperty('--ry', `${(px - 0.5) * 2 * maxTilt}deg`);
      el.style.setProperty('--mx', `${px * 100}%`);
      el.style.setProperty('--my', `${py * 100}%`);
    });
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div
      ref={ref}
      onPointerMove={tilt ? handleMove : undefined}
      onPointerLeave={tilt ? handleLeave : undefined}
      className={`glass rounded-2xl ${tilt ? 'tilt-card' : ''} ${className}`.trim()}
    >
      {tilt && <span className="tilt-highlight" aria-hidden="true" />}
      {children}
    </div>
  );
}
