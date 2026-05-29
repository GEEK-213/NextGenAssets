import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCallback, useRef } from 'react';

/**
 * AnimatedGradientBackground (Brutalist Spotlight)
 *
 * HOW IT WORKS:
 * Instead of colorful orbs, this provides a pure black background
 * with a very dark, subtle gray spotlight that tracks the user's cursor.
 * The rest of the surface is covered in a very faint noise texture to
 * give it an unpolished, raw feel.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children — Content rendered above the background
 * @param {string} props.className — Additional classes for the container
 */
export default function AnimatedGradientBackground({ children, className = '' }) {
  const containerRef = useRef(null);

  // Raw mouse position relative to viewport
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth the mouse position with a spring so the spotlight drags slightly behind
  const springConfig = { damping: 30, stiffness: 200, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Move the background of the spotlight div using a template
  const handleMouseMove = useCallback(
    (e) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
      }
    },
    [mouseX, mouseY]
  );

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden bg-black ${className}`}
    >
      {/* ── Background layer: pure black with noise ── */}
      <div className="absolute inset-0 z-0 bg-black" aria-hidden="true">
        {/* Noise texture overlay — adds grain to prevent banding and gives a raw feel */}
        <div
          className="absolute inset-0 opacity-[0.03] mix-blend-screen pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
          }}
        />

        {/* ── Spotlight element ── */}
        <motion.div
          className="absolute pointer-events-none z-0"
          style={{
            width: '800px',
            height: '800px',
            left: smoothX,
            top: smoothY,
            x: '-50%',
            y: '-50%',
            background: 'radial-gradient(circle, rgba(25, 25, 25, 0.8) 0%, rgba(0, 0, 0, 0) 60%)',
          }}
        />
      </div>

      {/* ── Content layer: above background ── */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
