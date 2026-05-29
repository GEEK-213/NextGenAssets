import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { staggerContainer, staggerItem, sectionReveal, viewportOnce } from '../lib/motion';

export default function FooterBrutalist() {
  return (
    <motion.footer
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="bg-surface text-primary border-t border-primary grid grid-cols-1 md:grid-cols-12 w-full px-margin-page py-16 gap-4"
    >
      <div className="md:col-span-6 flex flex-col justify-between h-full min-h-[150px]">
        <Link to="/" className="font-headline-md text-headline-md font-black text-primary uppercase tracking-tighter w-fit">
          NexGen Assets
        </Link>
        <div className="font-label-mono text-label-mono mt-8 md:mt-0 uppercase">
          © 2024 NEXGEN ASSETS. ENGINEERED FOR PERMANENCE.
        </div>
      </div>
      
      <motion.div
        variants={staggerContainer(0.06)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="md:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-8 md:justify-items-end text-left md:text-right"
      >
        {/* Column 1: Core Pages */}
        <motion.div variants={staggerItem} className="flex flex-col gap-4">
          <Link to="/catalog">
            <motion.span whileHover={{ color: 'var(--color-secondary)' }} transition={{ duration: 0 }} className="font-label-mono text-label-mono text-primary uppercase cursor-pointer inline-block">Catalog</motion.span>
          </Link>
          <Link to="/search">
            <motion.span whileHover={{ color: 'var(--color-secondary)' }} transition={{ duration: 0 }} className="font-label-mono text-label-mono text-primary uppercase cursor-pointer inline-block">Search</motion.span>
          </Link>
          <Link to="/designer/architect">
            <motion.span whileHover={{ color: 'var(--color-secondary)' }} transition={{ duration: 0 }} className="font-label-mono text-label-mono text-primary uppercase cursor-pointer inline-block">Designers</motion.span>
          </Link>
        </motion.div>
        
        {/* Column 2: User Pages */}
        <motion.div variants={staggerItem} className="flex flex-col gap-4">
          <Link to="/dashboard">
            <motion.span whileHover={{ color: 'var(--color-secondary)' }} transition={{ duration: 0 }} className="font-label-mono text-label-mono text-primary uppercase cursor-pointer inline-block">Dashboard</motion.span>
          </Link>
          <Link to="/catalog">
            <motion.span whileHover={{ color: 'var(--color-secondary)' }} transition={{ duration: 0 }} className="font-label-mono text-label-mono text-primary uppercase cursor-pointer inline-block">Assets</motion.span>
          </Link>
        </motion.div>
        
        {/* Column 3: Legal */}
        <motion.div variants={staggerItem} className="flex flex-col gap-4">
          <Link to="/">
            <motion.span whileHover={{ color: 'var(--color-secondary)' }} transition={{ duration: 0 }} className="font-label-mono text-label-mono text-primary uppercase cursor-pointer inline-block">Terms</motion.span>
          </Link>
          <Link to="/">
            <motion.span whileHover={{ color: 'var(--color-secondary)' }} transition={{ duration: 0 }} className="font-label-mono text-label-mono text-primary uppercase cursor-pointer inline-block">Privacy</motion.span>
          </Link>
        </motion.div>
      </motion.div>
    </motion.footer>
  );
}
