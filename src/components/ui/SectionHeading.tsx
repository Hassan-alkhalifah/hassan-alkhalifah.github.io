import { FadeIn } from './FadeIn';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  align?: 'start' | 'center';
  className?: string;
}

/** Eyebrow (with a gradient tick) + masked heading + gradient rule. */
export function SectionHeading({ eyebrow, title, align = 'start', className = '' }: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`.trim()}>
      <FadeIn>
        <span
          className={`inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.28em] text-muted ${
            centered ? 'justify-center' : ''
          }`}
        >
          <span className="h-px w-6 bg-signature" aria-hidden="true" />
          {eyebrow}
        </span>
      </FadeIn>
      <Reveal
        as="h2"
        text={title}
        className="mt-4 font-display text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-tight text-primary"
      />
      <div className={`rule-gradient mt-6 h-px w-24 ${centered ? 'mx-auto' : ''}`} />
    </div>
  );
}
