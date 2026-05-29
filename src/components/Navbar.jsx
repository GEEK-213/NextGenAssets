import { motion } from 'framer-motion';
import { Search, ShoppingCart, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

/**
 * Navbar — Sticky glassmorphic navigation bar.
 *
 * Features:
 * - Transparent initially, gains glass effect + bottom border after scrolling 80px
 * - Gradient logo text (Space Grotesk)
 * - Ghost search button, cart icon, mobile hamburger
 * - Smooth backdrop-blur transition
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Explore', href: '#explore' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Docs', href: '#docs' },
    { label: 'Blog', href: '#blog' },
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-zinc-950/80 backdrop-blur-xl border-b border-white/[0.06]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group" id="nav-logo">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-white font-bold text-sm font-display">
              N
            </div>
            <span className="text-xl font-bold font-display text-gradient">
              NexGen Assets
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                id={`nav-${link.label.toLowerCase()}`}
                className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-zinc-50 rounded-lg hover:bg-white/[0.05] transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Search Button */}
            <button
              id="nav-search"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-sm text-zinc-500 bg-white/[0.04] border border-white/[0.08] rounded-lg hover:border-violet-500/30 hover:text-zinc-300 transition-all duration-200"
            >
              <Search size={14} />
              <span>Search</span>
              <kbd className="ml-2 text-xs bg-white/[0.06] px-1.5 py-0.5 rounded font-mono">
                ⌘K
              </kbd>
            </button>

            {/* Cart */}
            <button
              id="nav-cart"
              className="relative p-2 text-zinc-400 hover:text-zinc-50 hover:bg-white/[0.05] rounded-lg transition-all duration-200"
            >
              <ShoppingCart size={18} />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-violet-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                2
              </span>
            </button>

            {/* Sign In — Desktop */}
            <button
              id="nav-signin"
              className="hidden md:flex px-4 py-2 text-sm font-medium text-zinc-300 border border-white/[0.1] rounded-xl hover:bg-white/[0.06] hover:text-white hover:border-violet-500/30 transition-all duration-200"
            >
              Sign In
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="nav-mobile-toggle"
              className="md:hidden p-2 text-zinc-400 hover:text-zinc-50 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <motion.div
        initial={false}
        animate={mobileMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="md:hidden overflow-hidden bg-zinc-950/95 backdrop-blur-xl border-b border-white/[0.06]"
      >
        <div className="px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block px-4 py-3 text-base font-medium text-zinc-400 hover:text-zinc-50 hover:bg-white/[0.05] rounded-lg transition-all"
            >
              {link.label}
            </a>
          ))}
          <button className="w-full mt-2 px-4 py-3 text-sm font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-xl transition-colors">
            Sign In
          </button>
        </div>
      </motion.div>
    </motion.nav>
  );
}
