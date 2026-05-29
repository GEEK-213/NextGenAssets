import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import NavbarBrutalist from './NavbarBrutalist';
import FooterBrutalist from './FooterBrutalist';
import { pageVariants, pageTransition } from '../lib/motion';

/**
 * Layout — Root shell with page transition animations.
 *
 * AnimatePresence + motion.div wraps the Outlet so every route
 * change triggers a slide-up entrance / slide-out exit.
 */
export default function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col font-body-md bg-surface text-primary">
      <NavbarBrutalist />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {/* key={location.pathname} forces remount on route change → triggers animations */}
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className="flex-grow flex flex-col"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <FooterBrutalist />
    </div>
  );
}
