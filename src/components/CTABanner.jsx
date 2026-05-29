import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/**
 * CTABanner — Full-width call-to-action section before the footer.
 *
 * Features:
 * - Ambient gradient orbs (smaller, faster variant)
 * - Gradient text headline
 * - Social proof count
 * - Single centered CTA button with glow
 * - Scroll-triggered blur-in reveal
 */
export default function CTABanner() {
  return (
    <section id="cta" className="relative py-24 sm:py-32 px-4 overflow-hidden">
      {/* Ambient orbs — faster, smaller variants for energy */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-violet-600/20 blur-[100px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] rounded-full bg-cyan-500/15 blur-[100px] animate-float-delayed" />
      </div>

      {/* Subtle gradient background wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-600/[0.03] to-transparent pointer-events-none" />

      {/* Content */}
      <motion.div
        initial={{ y: 40, opacity: 0, filter: 'blur(10px)' }}
        whileInView={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-3xl mx-auto text-center"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-tight">
          <span className="text-gradient">Ready to build</span>
          <br />
          <span className="text-zinc-50">something extraordinary?</span>
        </h2>

        <p className="mt-6 text-base sm:text-lg text-zinc-400 max-w-xl mx-auto">
          Join <span className="text-zinc-200 font-medium">2,000+</span> creators
          shipping faster with NexGen Assets.
        </p>

        <motion.div className="mt-8 sm:mt-10">
          <motion.button
            id="cta-get-started"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-2xl hover:shadow-violet-500/40 hover:from-violet-500 hover:to-fuchsia-500 transition-all duration-200 cursor-pointer"
          >
            Get Started Free
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        <p className="mt-4 text-xs text-zinc-600">
          No credit card required · Cancel anytime
        </p>
      </motion.div>
    </section>
  );
}
