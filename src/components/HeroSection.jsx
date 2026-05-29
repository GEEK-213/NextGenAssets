import { motion } from 'framer-motion';
import { ArrowRight, Play, PenTool, Smartphone, Box } from 'lucide-react';
import AnimatedGradientBackground from './ui/AnimatedGradientBackground';
import TextGenerateEffect from './ui/TextGenerateEffect';

/**
 * HeroSection — Cinematic homepage opening using Aceternity UI primitives.
 *
 * COMPOSITION:
 * 1. AnimatedGradientBackground — Framer Motion-driven gradient orbs
 * 2. TextGenerateEffect — Staggered word-by-word reveal with blur + rotateX
 * 3. Blur-in variants for subtitle and CTAs
 * 4. Stats bar with staggered scale-in
 */

// ── Blur-in variants for elements below the headline ──
const blurInVariants = {
  hidden: { y: 20, opacity: 0, filter: 'blur(10px)' },
  visible: {
    y: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

// ── Stats bar variants ──
const statsContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 1.4 },
  },
};

const statItemVariants = {
  hidden: { y: 30, opacity: 0, scale: 0.9 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

// Stats data
const stats = [
  { icon: PenTool, label: 'Figma', count: '128', color: 'bg-white/10 text-white' },
  { icon: Smartphone, label: 'Flutter', count: '64', color: 'bg-[#CCFF00]/20 text-[#CCFF00]' },
  { icon: Box, label: 'Blender', count: '42', color: 'bg-white/10 text-white' },
  { icon: ArrowRight, label: 'All Assets', count: '234+', color: 'bg-[#CCFF00]/20 text-[#CCFF00]' },
];

export default function HeroSection() {
  return (
    <AnimatedGradientBackground className="min-h-screen flex flex-col items-center justify-center pt-20 pb-16 px-4">
      <section id="hero" className="relative max-w-5xl mx-auto text-center">

        {/* ── Social proof badge ── */}
        <motion.div
          initial={{ y: 10, opacity: 0, scale: 0.95 }}
          whileInView={{ y: 0, opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-sm font-medium text-[#CCFF00] bg-[#CCFF00]/10 border border-[#CCFF00]/20 rounded-full"
        >
          <span className="animate-pulse-glow">✨</span>
          <span>200+ Premium Assets</span>
        </motion.div>

        {/* ════════════════════════════════════════════════════════════
            HEADLINE — TextGenerateEffect
            
            Line 1: "Design. Build. Ship." — gradient text
            Line 2: "Faster Than Ever." — white text
            
            Each word animates: y:40 → 0, opacity:0 → 1,
            rotateX:25° → 0°, blur:8px → 0px
            with staggerChildren: 0.1 (100ms between words)
            ════════════════════════════════════════════════════════════ */}
        <div className="font-display font-bold tracking-tight leading-none">
          <TextGenerateEffect
            text="Design. Build. Ship."
            as="h1"
            stagger={0.1}
            delay={0.2}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-2 sm:mb-4"
            wordClassName={() => 'text-white'}
          />
          <TextGenerateEffect
            text="Faster Than Ever."
            as="span"
            stagger={0.1}
            delay={0.55}
            className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-zinc-50"
            wordClassName={(word) => word === 'Ever.' ? 'text-[#CCFF00]' : 'text-white'}
          />
        </div>

        {/* ── Blur-in subtitle ── */}
        <motion.p
          variants={blurInVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: 0.9 }}
          className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed"
        >
          Premium Figma templates, Flutter UI kits, and 3D Blender models
          — crafted for builders who refuse to compromise.
        </motion.p>

        {/* ── Dual CTAs ── */}
        <motion.div
          initial={{ y: 20, opacity: 0, filter: 'blur(10px)' }}
          whileInView={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 sm:mt-10"
        >
          <motion.button
            id="hero-browse-cta"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-2 px-8 py-3.5 text-base font-semibold text-black bg-[#CCFF00] rounded-xl shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.4)] hover:bg-white transition-all duration-200 cursor-pointer"
          >
            Browse Assets
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <motion.button
            id="hero-reel-cta"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-8 py-3.5 text-base font-medium text-white bg-transparent border border-white/20 rounded-xl hover:bg-white/5 hover:border-[#CCFF00] hover:text-[#CCFF00] transition-all duration-200 cursor-pointer"
          >
            <Play size={16} className="text-current" />
            Watch Reel
          </motion.button>
        </motion.div>

        {/* ── Stats bar ── */}
        <motion.div
          variants={statsContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-12 sm:mt-16 max-w-2xl mx-auto"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={statItemVariants}
              whileHover={{ scale: 1.05, y: -4 }}
              className="glass rounded-xl px-4 py-4 flex flex-col items-center gap-2 group cursor-pointer hover:bg-white/[0.07] hover:border-violet-500/20 transition-all duration-300"
            >
              <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center`}>
                <stat.icon size={16} className="text-current" />
              </div>
              <span className="text-2xl font-bold font-display text-zinc-50 tabular-nums">{stat.count}</span>
              <span className="text-xs font-medium text-zinc-500 uppercase tracking-widest">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-zinc-950 to-transparent z-10 pointer-events-none" aria-hidden="true" />
    </AnimatedGradientBackground>
  );
}
