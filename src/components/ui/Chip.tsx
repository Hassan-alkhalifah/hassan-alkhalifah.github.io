import type { ReactNode } from 'react';

interface ChipProps {
  children: ReactNode;
  variant?: 'default' | 'accent' | 'disabled';
  title?: string;
}

const BASE = 'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium';
const VARIANTS: Record<NonNullable<ChipProps['variant']>, string> = {
  default: 'border border-stroke bg-elevated/60 text-muted',
  accent: 'border border-[color:color-mix(in_srgb,var(--accent)_45%,transparent)] text-accent',
  // "Code on request" — clearly non-interactive.
  disabled: 'border border-dashed border-stroke text-muted/70 cursor-not-allowed',
};

/** Small pill used for tech tags, skills, and status labels. */
export function Chip({ children, variant = 'default', title }: ChipProps) {
  return (
    <span className={`${BASE} ${VARIANTS[variant]}`} title={title}>
      {children}
    </span>
  );
}
