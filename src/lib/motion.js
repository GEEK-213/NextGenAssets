/**
 * motion.js — Shared brutalist animation variants for the entire app.
 *
 * Design language:
 *   - Mechanical easing [0.85, 0, 0.15, 1] — fast launch, hard brake
 *   - No soft fades. Things SNAP or SLIDE.
 *   - Stagger children with 0.04s delay (machine-gun rhythm)
 *   - Scroll-triggered reveals via whileInView
 */

// ── Core easing ──
export const EASE_BRUTAL = [0.85, 0, 0.15, 1];

// ── Page-level wrapper: slides up on mount ──
export const pageVariants = {
  initial: { y: 40, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: -20, opacity: 0 },
};
export const pageTransition = {
  duration: 0.4,
  ease: EASE_BRUTAL,
};

// ── Shutter reveal for headings: text slides up from behind a mask ──
export const shutterVariants = {
  hidden: { y: '100%' },
  visible: { y: 0 },
};
export const shutterTransition = {
  duration: 0.5,
  ease: EASE_BRUTAL,
};

// ── Stagger container: orchestrates child animations ──
export const staggerContainer = (staggerDelay = 0.04) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.1,
    },
  },
});

// ── Stagger child: each item slides up ──
export const staggerItem = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.35, ease: EASE_BRUTAL },
  },
};

// ── Slide-in from left (for sidebars, nav items) ──
export const slideInLeft = {
  hidden: { x: -40, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: EASE_BRUTAL },
  },
};

// ── Slide-in from right ──
export const slideInRight = {
  hidden: { x: 40, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: EASE_BRUTAL },
  },
};

// ── Scale-in (for stat numbers, badges) ──
export const scaleIn = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.3, ease: EASE_BRUTAL },
  },
};

// ── Section reveal: used with whileInView on scroll ──
export const sectionReveal = {
  hidden: { y: 60, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: EASE_BRUTAL },
  },
};

// ── Viewport trigger config (shared) ──
export const viewportOnce = { once: true, margin: '-80px' };
