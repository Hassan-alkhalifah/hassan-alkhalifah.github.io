import type { ReactNode } from 'react';
import { useParallax } from '../../hooks/useParallax';

interface SectionProps {
  id: string;
  children: ReactNode;
  /** Oversized outlined word that parallax-drifts behind the content (layer A). */
  ghost?: string;
  className?: string;
}

/**
 * Standard section shell. Transparent so the persistent 3D canvas shows through,
 * with an optional ghost-typography parallax layer behind the content. Content
 * is width-constrained and sits above the ghost.
 */
export function Section({ id, children, ghost, className = '' }: SectionProps) {
  const ghostRef = useParallax<HTMLDivElement>(0.5);

  return (
    <section
      id={id}
      className={`relative ${className}`}
      style={{ paddingBlock: 'var(--section-pad)' }}
    >
      {ghost ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <div ref={ghostRef} className="will-transform">
            <span className="ghost-type block whitespace-nowrap text-[clamp(5rem,20vw,16rem)] opacity-[0.055]">
              {ghost}
            </span>
          </div>
        </div>
      ) : null}
      <div className="content-max relative" style={{ zIndex: 1 }}>
        {children}
      </div>
    </section>
  );
}
