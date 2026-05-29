import { useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useCallback } from 'react';

/**
 * useTilt — Custom Framer Motion hook for 3D perspective tilt on hover.
 *
 * PHYSICS MODEL:
 * We track the cursor's (x, y) position relative to the card's bounding rect,
 * then map it to rotateX/rotateY values within ±maxTilt degrees.
 *
 * The cursor position is normalized to [0, 1] where (0,0) = top-left.
 * We then remap to [-maxTilt, +maxTilt]:
 *   - rotateY follows the X axis (left/right → tilt left/right)
 *   - rotateX follows the Y axis INVERTED (top → tilt forward, bottom → tilt backward)
 *
 * Spring physics ensure smooth entry/exit with natural damping.
 *
 * @param {number} maxTilt — Maximum rotation in degrees (default: 5)
 * @param {number} perspective — CSS perspective distance in px (default: 800)
 * @param {number} scale — Scale factor on hover (default: 1.02)
 * @returns {{ props, style, handlers }} — Spread these onto your motion.div
 */
export function useTilt({ maxTilt = 5, perspective = 800, scale = 1.02 } = {}) {
  // Raw cursor position values (0 to 1, normalized)
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Spring config: high stiffness for responsiveness, moderate damping for smooth return
  const springConfig = { stiffness: 300, damping: 20, mass: 0.5 };

  // Map normalized cursor position → rotation angles
  // x: 0→1 maps to +maxTilt→-maxTilt (inverted so cursor-right tilts right edge away)
  // y: 0→1 maps to -maxTilt→+maxTilt (cursor-top tilts top edge toward viewer)
  const rotateX = useSpring(useTransform(y, [0, 1], [maxTilt, -maxTilt]), springConfig);
  const rotateY = useSpring(useTransform(x, [0, 1], [-maxTilt, maxTilt]), springConfig);

  // Glare/highlight position for the border glow effect
  const glareX = useTransform(x, [0, 1], [0, 100]);
  const glareY = useTransform(y, [0, 1], [0, 100]);

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // Normalize cursor pos to [0, 1] within the card's bounds
    const normalizedX = (e.clientX - rect.left) / rect.width;
    const normalizedY = (e.clientY - rect.top) / rect.height;
    x.set(normalizedX);
    y.set(normalizedY);
  }, [x, y]);

  const handleMouseLeave = useCallback(() => {
    // Reset to center → springs animate back to (0, 0) rotation
    x.set(0.5);
    y.set(0.5);
  }, [x, y]);

  const style = {
    perspective: `${perspective}px`,
    rotateX,
    rotateY,
    scale,
    transformStyle: 'preserve-3d',
  };

  return {
    style,
    glareX,
    glareY,
    handlers: {
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
  };
}
