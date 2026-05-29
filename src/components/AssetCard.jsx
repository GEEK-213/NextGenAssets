import { motion } from 'framer-motion';
import ThreeDCard from './ui/ThreeDCard';

/**
 * AssetCard — A category card composed on top of ThreeDCard for 3D tilt.
 *
 * ThreeDCard handles all the physics:
 *   - useMotionValue for x/y cursor tracking
 *   - useTransform to map to rotateX/Y in [-12°, +12°]
 *   - useSpring for smooth interpolation
 *   - perspective: 1000 on parent wrapper
 *   - Glare overlay + border glow + parallax depth
 *
 * This component just provides the CONTENT — icon, title, count, etc.
 */
export default function AssetCard({
  title,
  subtitle,
  count,
  gradient,
  icon,
  className = '',
  featured = false,
}) {
  return (
    <ThreeDCard className={className} maxTilt={featured ? 8 : 12}>
      <div className="h-full flex flex-col p-6">
        {/* Icon / Visual area */}
        <div
          className={`
            relative rounded-xl overflow-hidden mb-4 flex items-center justify-center
            ${featured ? 'h-48 sm:h-56 md:h-64' : 'h-32 sm:h-40'}
            bg-gradient-to-br ${gradient} bg-opacity-10
          `}
        >
          {/* Gradient mesh background */}
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-[0.08]`} />

          {/* Floating icon */}
          <motion.span
            className={`relative z-10 ${featured ? 'text-6xl sm:text-7xl' : 'text-4xl sm:text-5xl'}`}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            {icon}
          </motion.span>

          {/* Decorative grid lines */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        {/* Text content */}
        <div className="flex-1 flex flex-col justify-end">
          <h3
            className={`font-display font-bold text-zinc-50 mb-1 ${featured ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'}`}
          >
            {title}
          </h3>
          <p className="text-sm text-zinc-500 mb-3 leading-relaxed">{subtitle}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-violet-400 bg-violet-500/10 px-3 py-1 rounded-full border border-violet-500/20">
              {count}
            </span>
            <span className="text-sm font-medium text-zinc-500 group-hover:text-violet-400 transition-colors flex items-center gap-1">
              Explore
              <motion.span
                className="inline-block"
                animate={{ x: 0 }}
                whileHover={{ x: 4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              >
                →
              </motion.span>
            </span>
          </div>
        </div>
      </div>
    </ThreeDCard>
  );
}
