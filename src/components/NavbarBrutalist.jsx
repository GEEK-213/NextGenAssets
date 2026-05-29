import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

export default function NavbarBrutalist() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  // ── Auth state from Zustand ──
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  // Dynamic nav links based on auth state
  const navLinks = [
    { to: '/catalog', label: 'Catalog' },
    { to: '/search', label: 'Search' },
    { to: '/designer/architect', label: 'Designers' },
    ...(user
      ? [{ to: '/dashboard', label: 'Dashboard' }]
      : [{ to: '/login', label: 'Login' }]
    ),
  ];

  return (
    <header className="bg-surface text-primary top-0 border-b border-primary flex justify-between items-center w-full px-margin-page h-20 brutal-border-b sticky z-50">
      <Link to="/" className="font-headline-md text-headline-md font-black tracking-tighter text-primary uppercase">
        NexGen Assets
      </Link>
      
      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-8 items-center">
        {navLinks.map((link) => (
          <Link key={link.to} to={link.to}>
            <motion.span 
              whileHover={{ color: 'var(--color-secondary)' }}
              className="font-label-bold text-label-bold uppercase cursor-pointer inline-block text-primary"
            >
              {link.label}
            </motion.span>
          </Link>
        ))}

        {/* Auth-aware: show user badge + logout OR register CTA */}
        {user ? (
          <div className="flex items-center gap-4">
            <span className="font-label-mono text-label-mono text-surface-tint uppercase border border-primary px-3 py-1">
              {user.name || user.email}
            </span>
            <button
              onClick={handleLogout}
              className="font-label-bold text-label-bold uppercase text-primary hover:text-rose-500 cursor-pointer transition-none"
            >
              LOGOUT
            </button>
          </div>
        ) : (
          <Link to="/register">
            <motion.span
              whileHover={{ backgroundColor: 'var(--color-secondary)', color: 'var(--color-on-secondary)' }}
              transition={{ duration: 0 }}
              className="font-label-bold text-label-bold uppercase cursor-pointer inline-block bg-primary text-on-primary px-4 py-2 border border-primary"
            >
              REGISTER
            </motion.span>
          </Link>
        )}
      </nav>

      {/* Mobile Hamburger */}
      <button 
        className="md:hidden border border-primary p-2 hover:bg-primary hover:text-surface transition-none cursor-pointer"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
          {mobileMenuOpen ? (
            <>
              <line x1="6" y1="6" x2="18" y2="18"></line>
              <line x1="6" y1="18" x2="18" y2="6"></line>
            </>
          ) : (
            <>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </>
          )}
        </svg>
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.3, ease: [0.85, 0, 0.15, 1] }}
            className="fixed inset-0 top-20 bg-surface border-t border-primary z-40 flex flex-col md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05, duration: 0.2 }}
              >
                <Link
                  to={link.to}
                  className="block p-6 border-b border-primary font-headline-md text-headline-md uppercase hover:bg-primary hover:text-on-primary transition-none"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

            {/* Mobile auth action */}
            {user ? (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05, duration: 0.2 }}
              >
                <button
                  onClick={handleLogout}
                  className="block w-full text-left p-6 border-b border-primary font-headline-md text-headline-md uppercase text-rose-500 hover:bg-rose-500 hover:text-white transition-none cursor-pointer"
                >
                  LOGOUT
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05, duration: 0.2 }}
              >
                <Link
                  to="/register"
                  className="block p-6 border-b border-primary font-headline-md text-headline-md uppercase bg-primary text-on-primary hover:bg-secondary transition-none"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  REGISTER
                </Link>
              </motion.div>
            )}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
