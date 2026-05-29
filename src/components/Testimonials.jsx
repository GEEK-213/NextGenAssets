import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

/**
 * Testimonials — Glass-panel testimonial cards with scroll reveal.
 *
 * Layout: 3-column grid on desktop, horizontal scroll on mobile.
 * Each card has the standard glassmorphic treatment and staggered entry.
 */

const testimonials = [
  {
    quote: "NexGen Assets completely transformed our design workflow. The Figma templates are incredibly well-structured and saved us weeks of work on our SaaS redesign.",
    name: 'Sarah Chen',
    handle: '@sarahchen_dev',
    role: 'Lead Designer at Vercel',
    avatar: 'SC',
    avatarGradient: 'from-violet-500 to-fuchsia-500',
    rating: 5,
  },
  {
    quote: "The Flutter UI kits are production-ready out of the box. Clean architecture, smooth animations, dark mode support — everything we needed to ship 3x faster.",
    name: 'Marcus Johnson',
    handle: '@marcusj',
    role: 'Mobile Lead at Stripe',
    avatar: 'MJ',
    avatarGradient: 'from-fuchsia-500 to-pink-500',
    rating: 5,
  },
  {
    quote: "Best 3D assets marketplace I've found. The Blender models are high-poly with PBR materials ready to go. The attention to detail is unmatched in this price range.",
    name: 'Aiko Tanaka',
    handle: '@aiko3d',
    role: '3D Artist at Epic Games',
    avatar: 'AT',
    avatarGradient: 'from-cyan-400 to-blue-500',
    rating: 5,
  },
];

const cardVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      delay: i * 0.12,
    },
  }),
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 sm:py-28 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ y: 40, opacity: 0, filter: 'blur(10px)' }}
          whileInView={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-zinc-50">
            Loved by <span className="text-gradient">Builders</span>
          </h2>
          <p className="mt-4 text-base text-zinc-500 max-w-lg mx-auto">
            Join thousands of creators who ship faster with NexGen Assets.
          </p>
        </motion.div>

        {/* Testimonial cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="relative group rounded-2xl p-6 sm:p-8 bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] hover:border-violet-500/20 hover:bg-white/[0.05] transition-all duration-300"
            >
              {/* Decorative quote icon */}
              <div className="absolute top-6 right-6 text-zinc-800 group-hover:text-violet-500/20 transition-colors duration-300">
                <Quote size={32} />
              </div>

              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>

              {/* Author info */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.avatarGradient} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-100">{testimonial.name}</p>
                  <p className="text-xs text-zinc-500">
                    <span className="text-violet-400">{testimonial.handle}</span>
                    {' · '}
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
