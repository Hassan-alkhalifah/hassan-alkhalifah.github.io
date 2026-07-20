import type { ReactNode } from 'react';
import { useMagnetic } from '../../hooks/useMagnetic';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'ghost';
  magnetic?: boolean;
  external?: boolean;
  download?: boolean;
  ariaLabel?: string;
  className?: string;
}

const PRIMARY =
  'group relative inline-flex items-center justify-center rounded-full bg-signature p-[1.5px] ' +
  'font-medium transition-shadow duration-300 hover:shadow-glow focus-visible:shadow-glow';
const PRIMARY_INNER =
  'inline-flex items-center gap-2 rounded-full bg-panel px-6 py-3 text-sm text-primary ' +
  'transition-colors duration-300 group-hover:bg-elevated';
const GHOST =
  'inline-flex items-center gap-2 rounded-full border border-stroke px-6 py-3 text-sm font-medium ' +
  'text-muted transition-colors duration-300 hover:border-accent hover:text-primary';

/**
 * Primary (gradient-ring) or ghost button. Renders an <a> when `href` is set,
 * otherwise a <button>. When `magnetic`, it is wrapped in a span that eases
 * toward the cursor (disabled on touch inside the hook).
 */
export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  magnetic = false,
  external = false,
  download = false,
  ariaLabel,
  className = '',
}: ButtonProps) {
  const magRef = useMagnetic<HTMLSpanElement>(0.3, 70);

  const content =
    variant === 'primary' ? <span className={PRIMARY_INNER}>{children}</span> : children;
  const classes = `${variant === 'primary' ? PRIMARY : GHOST} ${className}`.trim();

  const element = href ? (
    <a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      download={download || undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer noopener' : undefined}
      className={classes}
    >
      {content}
    </a>
  ) : (
    <button type="button" onClick={onClick} aria-label={ariaLabel} className={classes}>
      {content}
    </button>
  );

  if (!magnetic) return element;
  return (
    <span ref={magRef} className="inline-block will-transform">
      {element}
    </span>
  );
}
