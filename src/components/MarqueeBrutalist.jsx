import { motion } from 'framer-motion';

/**
 * MarqueeBrutalist — Infinite horizontal ticker with seamless loop.
 *
 * Animation physics:
 *   - We render the content TWICE side-by-side so the second copy
 *     seamlessly fills the gap when the first scrolls out.
 *   - x animates from '0%' to '-50%' (half the total width = one full copy).
 *   - Linear easing + Infinity repeat = constant-velocity belt.
 *   - whitespace-nowrap on the inner container prevents wrapping.
 */

const MARQUEE_TEXT = 'FIGMA • FLUTTER • BLENDER • UNITY • REACT • SPLINE • FIGMA • FLUTTER • BLENDER • UNITY • REACT • SPLINE • ';

export default function MarqueeBrutalist() {
  return (
    /* ── Outer container: clips overflow, sets the blue strip ── */
    <div className="bg-secondary text-on-secondary py-3 brutal-border-b overflow-hidden flex items-center h-16 w-full">

      {/* ── Inner motion track: slides from 0% to -50% infinitely ── */}
      <motion.div
        /* x: '0%' → '-50%' scrolls exactly one copy out of view */
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          repeat: Infinity,     // Loop forever
          duration: 20,         // Seconds per full scroll cycle — adjust for speed
          ease: 'linear',       // Constant velocity — no acceleration
          repeatType: 'loop',   // Seamless restart, no reverse
        }}
        /* whitespace-nowrap prevents line breaks; inline-flex keeps children on one line */
        className="font-label-mono text-label-mono uppercase tracking-widest flex items-center whitespace-nowrap"
      >
        {/* Two identical spans = seamless infinite illusion */}
        <span className="px-4">{MARQUEE_TEXT}</span>
        <span className="px-4">{MARQUEE_TEXT}</span>
      </motion.div>
    </div>
  );
}
