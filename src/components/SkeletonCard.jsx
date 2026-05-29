import { motion } from 'framer-motion';
import { staggerItem } from '../lib/motion';

/**
 * SkeletonCard — Brutalist loading skeleton.
 *
 * Uses a pulsing charcoal gray background with a stark border to mimic
 * the exact shape of our asset cards while data is being fetched.
 */
export default function SkeletonCard() {
  return (
    <motion.div variants={staggerItem} className="bg-background flex flex-col h-full cursor-pointer p-[1px]">
      <div className="flex flex-col h-full bg-surface-container border border-primary/10">
        {/* Image Placeholder */}
        <div className="w-full aspect-video border-b border-primary bg-[#111111] animate-pulse"></div>
        
        {/* Info Placeholder */}
        <div className="p-container-padding flex flex-col flex-grow justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="h-6 w-3/4 bg-[#111111] animate-pulse"></div>
            <div className="h-4 w-1/2 bg-[#111111] animate-pulse"></div>
          </div>
          <div className="flex justify-between items-end border-t border-primary pt-4 mt-auto">
            <div className="h-4 w-16 bg-[#111111] animate-pulse"></div>
            <div className="h-6 w-20 bg-[#111111] animate-pulse"></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
