import { motion } from 'framer-motion';

/**
 * TrustBar — Infinite scrolling marquee of partner/client logos.
 *
 * TECHNIQUE:
 * We duplicate the logo set and use a CSS @keyframes translateX animation
 * to create a seamless infinite scroll. The duplication ensures no gap
 * when the first set scrolls out and the copy takes over.
 *
 * Individual logos are grayscale by default and de-grayscale + glow on hover.
 */

// Mock partner names (displayed as styled text badges since we don't have real logos)
const partners = [
  { name: 'Vercel', icon: '▲' },
  { name: 'Figma', icon: '◈' },
  { name: 'Linear', icon: '◐' },
  { name: 'Stripe', icon: '◆' },
  { name: 'Supabase', icon: '⚡' },
  { name: 'Framer', icon: '◎' },
  { name: 'Notion', icon: '■' },
  { name: 'Railway', icon: '◇' },
];

function LogoBadge({ partner }) {
  return (
    <div className="flex items-center gap-2.5 px-6 py-3 mx-4 rounded-xl bg-white/[0.02] border border-white/[0.04] text-zinc-600 hover:text-zinc-200 hover:bg-white/[0.05] hover:border-violet-500/20 transition-all duration-300 cursor-default select-none group">
      <span className="text-lg opacity-40 group-hover:opacity-100 transition-opacity">{partner.icon}</span>
      <span className="text-sm font-medium font-display tracking-wide whitespace-nowrap">{partner.name}</span>
    </div>
  );
}

export default function TrustBar() {
  return (
    <section id="trust" className="relative py-16 sm:py-20 overflow-hidden">
      {/* Top and bottom gradient fades for seamless blending */}
      <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-zinc-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-zinc-950 to-transparent z-10 pointer-events-none" />

      {/* Title */}
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center text-sm sm:text-base text-zinc-600 mb-8 px-4"
      >
        Trusted by <span className="text-zinc-400 font-medium">2,000+</span> designers and developers worldwide
      </motion.p>

      {/* Marquee container */}
      <div className="relative">
        {/* Left/right gradient masks for seamless edge fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-zinc-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-zinc-950 to-transparent z-10 pointer-events-none" />

        {/* Scrolling track — duplicated for seamless loop */}
        <div className="flex animate-marquee hover:[animation-play-state:paused]">
          {/* First set */}
          {partners.map((partner, i) => (
            <LogoBadge key={`a-${i}`} partner={partner} />
          ))}
          {/* Duplicate set for seamless loop */}
          {partners.map((partner, i) => (
            <LogoBadge key={`b-${i}`} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  );
}
