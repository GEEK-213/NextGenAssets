import { motion } from 'framer-motion';

/**
 * TextGenerateEffect — Aceternity-style staggered word reveal.
 *
 * HOW IT WORKS:
 * 1. The `text` prop is split on whitespace into individual words.
 * 2. A parent motion.div uses `variants` with `staggerChildren: 0.1`
 *    to cascade its children with 100ms delay between each word.
 * 3. Each word is a motion.span that animates:
 *      FROM → y: 40px, opacity: 0, filter: blur(8px)
 *      TO   → y: 0, opacity: 1, filter: blur(0px)
 *    This creates a "materializing" effect — words rise up from below
 *    while simultaneously deblurring into focus.
 *
 * DESIGN DECISIONS:
 * - The blur → deblur transition adds a "spatial depth" feel that plain
 *   opacity/y doesn't achieve. It makes words feel like they're emerging
 *   from a foggy background plane.
 * - Each word has `display: inline-block` so transforms apply per-word
 *   without breaking the text flow.
 * - The parent carries `perspective: 600px` and each word has a subtle
 *   `rotateX` flip for 3D depth during the reveal.
 *
 * @param {Object} props
 * @param {string} props.text — The full sentence to animate (split on spaces)
 * @param {string} props.className — Additional classes for the container
 * @param {number} props.stagger — Delay between words in seconds (default: 0.1)
 * @param {number} props.delay — Initial delay before animation starts (default: 0)
 * @param {'h1'|'h2'|'h3'|'p'|'span'} props.as — HTML element type (default: 'h1')
 * @param {Function} props.wordClassName — Optional callback (word, index) => className for per-word styling
 */

// ── Parent variant: orchestrates staggered children ──
const containerVariants = (stagger, delay) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
});

// ── Child variant: each word's entrance animation ──
const wordVariants = {
  hidden: {
    y: 40,
    opacity: 0,
    rotateX: 25,
    filter: 'blur(8px)',
  },
  visible: {
    y: 0,
    opacity: 1,
    rotateX: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function TextGenerateEffect({
  text,
  className = '',
  stagger = 0.1,
  delay = 0,
  as = 'h1',
  wordClassName,
}) {
  // Split text into words, preserving original spacing
  const words = text.split(' ');

  // Create the motion-wrapped HTML element (h1, h2, p, etc.)
  const MotionTag = motion[as] || motion.h1;

  return (
    <MotionTag
      variants={containerVariants(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={className}
      style={{ perspective: '600px' }}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          variants={wordVariants}
          className={`inline-block ${wordClassName ? wordClassName(word, i) : ''}`}
          style={{
            marginRight: '0.3em',
            transformOrigin: 'bottom center',
          }}
        >
          {word}
        </motion.span>
      ))}
    </MotionTag>
  );
}
