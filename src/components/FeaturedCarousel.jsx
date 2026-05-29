import { motion } from 'framer-motion';
import { Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { useTilt } from '../hooks/useTilt';
import { useMotionTemplate } from 'framer-motion';

/**
 * FeaturedCarousel — Horizontal scrolling carousel of trending asset cards.
 *
 * Features:
 * - Snap scrolling with CSS scroll-snap
 * - Arrow navigation (desktop), swipe (mobile)
 * - Each card has 3D tilt hover from useTilt hook
 * - Star ratings in amber
 * - Scroll reveal on section entry
 */

const featuredAssets = [
  {
    title: 'Nova Dashboard Pro',
    price: '$49',
    rating: 5,
    category: 'Figma',
    categoryColor: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    gradient: 'from-violet-600/20 to-fuchsia-600/20',
    icon: '📊',
  },
  {
    title: 'Fintech Mobile Kit',
    price: '$39',
    rating: 5,
    category: 'Flutter',
    categoryColor: 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20',
    gradient: 'from-fuchsia-600/20 to-pink-600/20',
    icon: '💳',
  },
  {
    title: 'Mecha Character Pack',
    price: '$59',
    rating: 4,
    category: '3D Model',
    categoryColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    gradient: 'from-cyan-500/20 to-blue-600/20',
    icon: '🤖',
  },
  {
    title: 'SaaS Landing Pages',
    price: '$29',
    rating: 5,
    category: 'Figma',
    categoryColor: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    gradient: 'from-violet-600/20 to-indigo-600/20',
    icon: '🚀',
  },
  {
    title: 'E-Commerce UI Kit',
    price: '$34',
    rating: 4,
    category: 'Flutter',
    categoryColor: 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20',
    gradient: 'from-fuchsia-600/20 to-rose-600/20',
    icon: '🛍️',
  },
  {
    title: 'Abstract Sculptures',
    price: '$44',
    rating: 5,
    category: '3D Model',
    categoryColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    gradient: 'from-cyan-500/20 to-teal-600/20',
    icon: '🗿',
  },
];

function CarouselCard({ asset }) {
  const { style: tiltStyle, glareX, glareY, handlers } = useTilt({
    maxTilt: 4,
    perspective: 600,
    scale: 1.03,
  });

  const glareBackground = useMotionTemplate`
    radial-gradient(
      250px circle at ${glareX}% ${glareY}%,
      rgba(139, 92, 246, 0.1),
      transparent 60%
    )
  `;

  return (
    <motion.div
      style={tiltStyle}
      {...handlers}
      className="flex-shrink-0 w-[280px] sm:w-[300px] snap-center group"
    >
      <div className="relative rounded-2xl overflow-hidden bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] hover:border-violet-500/25 transition-colors duration-300">
        {/* Glare overlay */}
        <motion.div
          className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
          style={{ background: glareBackground }}
        />

        {/* Preview area */}
        <div className={`relative h-44 flex items-center justify-center bg-gradient-to-br ${asset.gradient}`}>
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)`,
              backgroundSize: '20px 20px',
            }}
          />
          <motion.span
            className="text-5xl relative z-10"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            {asset.icon}
          </motion.span>
        </div>

        {/* Card body */}
        <div className="relative z-20 p-5">
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${asset.categoryColor}`}>
              {asset.category}
            </span>
            <span className="text-lg font-bold font-mono text-zinc-50">{asset.price}</span>
          </div>
          <h4 className="text-base font-semibold text-zinc-100 mb-2 font-display">{asset.title}</h4>
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={14}
                className={i < asset.rating ? 'text-amber-400 fill-amber-400' : 'text-zinc-700'}
              />
            ))}
            <span className="ml-2 text-xs text-zinc-600">{asset.rating}.0</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedCarousel() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = 320;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="trending" className="relative py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header + Nav Arrows */}
        <motion.div
          initial={{ y: 40, opacity: 0, filter: 'blur(10px)' }}
          whileInView={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-zinc-50">
              Trending <span className="text-gradient">This Week</span>
            </h2>
            <p className="mt-2 text-base text-zinc-500">Hand-picked by our curators.</p>
          </div>

          {/* Arrow navigation — desktop only */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              id="carousel-prev"
              onClick={() => scroll('left')}
              className="p-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-zinc-400 hover:text-white hover:bg-white/[0.08] hover:border-violet-500/30 transition-all duration-200 cursor-pointer"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              id="carousel-next"
              onClick={() => scroll('right')}
              className="p-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-zinc-400 hover:text-white hover:bg-white/[0.08] hover:border-violet-500/30 transition-all duration-200 cursor-pointer"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* Scrollable carousel track */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {/* Leading spacer for alignment */}
            <div className="flex-shrink-0 w-0 sm:w-0" />
            {featuredAssets.map((asset, i) => (
              <CarouselCard key={i} asset={asset} />
            ))}
            {/* Trailing spacer */}
            <div className="flex-shrink-0 w-4" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
