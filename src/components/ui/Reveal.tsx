import { motion, useReducedMotion, type Variants } from 'framer-motion';

type Tag = 'h1' | 'h2' | 'h3' | 'p' | 'span';

const MOTION_TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
} as const;

interface RevealProps {
  text: string;
  as?: Tag;
  className?: string;
  delay?: number;
}

const container: Variants = {
  hidden: {},
  visible: (delay: number) => ({
    transition: { staggerChildren: 0.04, delayChildren: delay },
  }),
};

// A fade + rise per word. Deliberately NOT an overflow-hidden mask: clipping the
// line box cuts the dots above/below Arabic letters (ن، خ، ة). Splitting on words
// (never characters) also keeps Arabic letterforms connected.
const word: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

/** Staggered word reveal for headings. Falls back to plain text under reduced motion. */
export function Reveal({ text, as = 'h2', className = '', delay = 0 }: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = MOTION_TAGS[as];

  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{text}</Plain>;
  }

  const words = text.split(' ');
  return (
    <Comp
      className={className}
      variants={container}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
    >
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block me-[0.25em]">
          <motion.span className="inline-block" variants={word}>
            {w}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
}
