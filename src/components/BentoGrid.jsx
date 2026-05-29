import { motion } from 'framer-motion';
import AssetCard from './AssetCard';
import { ArrowRight, Sparkles } from 'lucide-react';

/**
 * BentoGrid — Asymmetric "Bento Box" layout for asset categories.
 *
 * LAYOUT ARCHITECTURE (Desktop):
 * ┌────────────────────────┬─────────────┐
 * │                        │  Flutter    │
 * │   Figma Templates      │  Kits       │
 * │   (col-span-2,         │  (1×1)      │
 * │    row-span-2)         ├─────────────┤
 * │                        │  3D Models  │
 * │   FEATURED — largest   │  (1×1)      │
 * │   visual anchor        │             │
 * ├────────────────────────┴─────────────┤
 * │   ALL ACCESS PASS (col-span-3)       │
 * │   Gradient CTA banner                │
 * └──────────────────────────────────────┘
 *
 * Mobile: Collapses to single column, stacked vertically.
 */

// Section-level scroll reveal variants
const sectionVariants = {
  hidden: { y: 60, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.12,
    },
  },
};

export default function BentoGrid() {
  return (
    <section id="explore" className="relative py-20 sm:py-28 px-4">
      <div className="max-w-7xl mx-auto">
        {/* ============================================================
            SECTION HEADER — Scroll-triggered blur-in
            ============================================================ */}
        <motion.div
          initial={{ y: 40, opacity: 0, filter: 'blur(10px)' }}
          whileInView={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium text-violet-400 bg-violet-500/10 border border-violet-500/20 rounded-full uppercase tracking-widest mb-4">
            <Sparkles size={12} />
            Curated Collection
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight">
            <span className="text-gradient">Everything You Need</span>
            <br />
            <span className="text-zinc-50">to Ship</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-500 max-w-xl mx-auto">
            From pixel-perfect UI kits to production-ready
            3D models — all in one place.
          </p>
        </motion.div>

        {/* ============================================================
            BENTO GRID — 3-column asymmetric layout
            Each AssetCard has independent scroll-reveal + 3D tilt hover.
            ============================================================ */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto"
        >
          {/* FIGMA — Featured card, 2×2 dominant anchor */}
          <AssetCard
            title="Figma Templates"
            subtitle="Production-ready dashboard UIs, landing pages, and design systems. Pixel-perfect, fully responsive, dark mode ready."
            count="128 assets · From $19"
            gradient="from-violet-600 to-fuchsia-600"
            icon="🎨"
            className="md:col-span-2 md:row-span-2"
            featured
          />

          {/* FLUTTER — Top-right, 1×1 */}
          <AssetCard
            title="Flutter UI Kits"
            subtitle="Cross-platform mobile app interfaces with clean architecture and smooth animations."
            count="64 assets · From $24"
            gradient="from-fuchsia-500 to-pink-500"
            icon="📱"
          />

          {/* BLENDER — Mid-right, 1×1 */}
          <AssetCard
            title="3D Blender Models"
            subtitle="High-poly characters, environments, and product mockups with PBR materials."
            count="42 assets · From $29"
            gradient="from-cyan-400 to-blue-500"
            icon="🧊"
          />

          {/* ALL ACCESS PASS — Full-width bottom banner */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-3 relative group rounded-2xl overflow-hidden cursor-pointer"
          >
            {/* Gradient background — subtle, layered */}
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600/[0.08] via-fuchsia-600/[0.05] to-cyan-500/[0.08] group-hover:from-violet-600/[0.12] group-hover:via-fuchsia-600/[0.08] group-hover:to-cyan-500/[0.12] transition-all duration-500" />
            <div className="absolute inset-0 border border-white/[0.06] group-hover:border-violet-500/20 rounded-2xl transition-colors duration-300" />

            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between p-8 sm:p-10 gap-6">
              <div className="flex items-center gap-5">
                {/* Animated diamond icon */}
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-2xl shadow-lg shadow-violet-500/25 shrink-0"
                >
                  ◆
                </motion.div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-zinc-50 mb-1">
                    All Access Pass
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400">
                    Get unlimited access to every asset. Forever. One price, zero limits.
                  </p>
                </div>
              </div>

              <motion.button
                id="bento-all-access-cta"
                whileHover={{ scale: 1.05, x: 4 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/40 transition-all duration-200 shrink-0 cursor-pointer"
              >
                View Plans
                <ArrowRight size={16} />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
