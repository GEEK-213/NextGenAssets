import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

/**
 * HeroBrutalist — Full-width hero with shutter-reveal text animation.
 *
 * Animation physics:
 *   - H1 uses a "shutter reveal": text starts at y:'100%' (fully below the
 *     overflow-hidden mask) and slides to y:0 with a sharp custom ease
 *     [0.85, 0, 0.15, 1] — fast start, decelerating snap.
 *   - CTA button uses the same ease with a 0.15s stagger delay.
 */
export default function HeroBrutalist() {
  /* ── Shared easing: aggressive cubic-bezier for mechanical feel ── */
  const shutterEase = [0.85, 0, 0.15, 1]; // fast launch → hard brake

  return (
    <section className="w-full brutal-border-b py-24 md:py-32 px-margin-mobile md:px-margin-page flex flex-col items-start justify-center bg-surface">

      {/* ── SHUTTER REVEAL: overflow-hidden clips the text while it slides up ── */}
      <div className="overflow-hidden w-full"> {/* Mask — hides the text until it slides into view */}
        <motion.h1
          /* Start: text is pushed 100% below the mask boundary */
          initial={{ y: '100%' }}
          /* End: text slides up to its natural position */
          animate={{ y: 0 }}
          /* Duration 0.5s with the custom brutalist ease curve */
          transition={{ duration: 0.5, ease: shutterEase }}
          className="font-display-2xl text-display-2xl text-primary uppercase break-words hyphens-auto w-full text-left leading-[0.85] tracking-tighter max-w-[1400px]"
        >
          ASSETS FOR THE RUTHLESS BUILDER.
        </motion.h1>
      </div>

      {/* ── CTA BUTTON: same shutter reveal with staggered delay ── */}
      <div className="overflow-hidden mt-12"> {/* Mask for button reveal */}
        <motion.div
          /* Same shutter physics, 0.15s after the headline finishes */
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: shutterEase, delay: 0.15 }}
        >
          {/* Link wraps the button to navigate to /catalog */}
          <Link to="/catalog">
            <motion.button
              /* Hover: instant color inversion — duration:0 = zero interpolation */
              whileHover={{
                backgroundColor: "var(--color-secondary)",
                color: "var(--color-on-secondary)",
                scale: 1.02 // slight scale bump for tactile feedback
              }}
              whileTap={{ scale: 0.98 }} // press-in feel
              transition={{ duration: 0 }} // Snappy, instant hover flip — no easing
              className="bg-primary text-on-primary font-label-bold text-label-bold px-8 py-4 uppercase brutal-border cursor-pointer transition-none"
            >
              BROWSE CATALOG
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
