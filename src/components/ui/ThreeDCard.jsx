import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useCallback, useRef, useState } from 'react';

/**
 * ThreeDCard — Brutalist 3D perspective card.
 *
 * ═══════════════════════════════════════════════════════════════════
 *  THE MATH — How mouse position becomes 3D rotation
 * ═══════════════════════════════════════════════════════════════════
 *
 *  Step 1: GET THE CARD'S BOUNDING BOX
 *    const rect = element.getBoundingClientRect()
 *
 *  Step 2: CALCULATE CURSOR POSITION RELATIVE TO CARD CENTER
 *    centerX = rect.left + rect.width / 2
 *    centerY = rect.top + rect.height / 2
 *    offsetX = (mouseX - centerX) / (rect.width / 2)   → range: [-1, +1]
 *    offsetY = (mouseY - centerY) / (rect.height / 2)   → range: [-1, +1]
 *
 *  Step 3: MAP TO ROTATION WITH useTransform
 *    rotateY = useTransform(offsetX, [-1, 1], [-maxTilt, +maxTilt])
 *    rotateX = useTransform(offsetY, [-1, 1], [+maxTilt, -maxTilt])
 *
 *  Step 4: SPRING PHYSICS
 *    Both rotateX and rotateY are wrapped in useSpring()
 *
 *  Step 5: PERSPECTIVE
 *    The PARENT div gets `perspective: 1000px`.
 *
 * ═══════════════════════════════════════════════════════════════════
 *
 * BRUTALIST EFFECTS:
 * - Card surface is charcoal (#111111)
 * - Border is 10% white, but on hover it snaps to neon #CCFF00
 * - Solid, harsh drop shadow (8px 8px 0px 0px #CCFF00) on hover
 * - No soft glare, no soft fuzz
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children — Card content
 * @param {string} props.className — Grid/layout classes for the outer wrapper
 * @param {number} props.maxTilt — Maximum rotation in degrees (default: 12)
 */
export default function ThreeDCard({ children, className = '', maxTilt = 12 }) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // ── Step 2: Raw motion values for normalized cursor offset ──
  // Range: [-1, +1] where 0 = card center
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // ── Step 4: Spring configuration ──
  const springConfig = { stiffness: 150, damping: 15, mass: 0.5 };

  // ── Step 3: Map cursor offset → rotation angles ──
  const rotateY = useSpring(
    useTransform(mouseX, [-1, 1], [-maxTilt, maxTilt]),
    springConfig
  );

  const rotateX = useSpring(
    useTransform(mouseY, [-1, 1], [maxTilt, -maxTilt]),
    springConfig
  );

  // ── Scale spring: lifts on hover ──
  const scaleMotion = useMotionValue(1);
  const scaleSpring = useSpring(scaleMotion, { stiffness: 300, damping: 25 });

  // ── Step 1 + 2: Calculate cursor position relative to card center ──
  const handleMouseMove = useCallback((e) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Normalize to [-1, +1]
    const normalizedX = (e.clientX - centerX) / (rect.width / 2);
    const normalizedY = (e.clientY - centerY) / (rect.height / 2);

    mouseX.set(normalizedX);
    mouseY.set(normalizedY);
  }, [mouseX, mouseY]);

  // ── Step 4: Spring physics snap back to neutral ──
  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
    scaleMotion.set(1.04);
  }, [scaleMotion]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    // Reset to center → springs animate rotateX/Y back to 0
    mouseX.set(0);
    mouseY.set(0);
    scaleMotion.set(1);
  }, [mouseX, mouseY, scaleMotion]);

  return (
    /* ── Step 5: PARENT carries perspective so child can rotate in 3D space ── */
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        ref={cardRef}
        style={{
          rotateX,
          rotateY,
          scale: scaleSpring,
          transformStyle: 'preserve-3d',
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        /* Scroll-triggered entrance */
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`
          relative rounded-2xl overflow-hidden cursor-pointer h-full
          bg-[#111111]
          border
          transition-all duration-200
          ${isHovered ? 'border-[#CCFF00]' : 'border-white/10'}
        `}
      >
        {/* ── Brutalist hard shadow on hover ── */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            boxShadow: isHovered
              ? '8px 8px 0px 0px rgba(204,255,0,1)'
              : 'none',
            transition: 'box-shadow 0.2s ease',
          }}
        />

        {/* ── Content layer: pushed forward in Z for parallax depth ── */}
        <div
          className="relative z-20 h-full"
          style={{ transform: 'translateZ(40px)' }}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}
