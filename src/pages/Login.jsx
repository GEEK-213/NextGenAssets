import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import {
  shutterVariants,
  shutterTransition,
  staggerContainer,
  staggerItem,
} from '../lib/motion';

/**
 * Login — Brutalist auth form.
 *
 * Wiring:
 *   - email + password tracked with local useState
 *   - on submit → calls useAuthStore.login(email, password)
 *   - button shows "AUTHENTICATING..." + disabled while isLoading
 *   - error from backend rendered in stark red text
 */
export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // ── Pull state + actions from Zustand ──
  const { login, isLoading, error, clearError } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center p-4 md:p-margin-page bg-surface min-h-[calc(100vh-160px)]">
      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        animate="visible"
        className="w-full max-w-[520px] border border-primary bg-surface shadow-[4px_4px_0_0_rgba(0,0,0,1)]"
      >
        {/* ── Header ── */}
        <div className="border-b border-primary p-container-padding overflow-hidden">
          <motion.h1
            variants={shutterVariants}
            initial="hidden"
            animate="visible"
            transition={shutterTransition}
            className="font-display-lg text-display-lg uppercase tracking-tighter leading-none text-primary"
          >
            LOGIN
          </motion.h1>
          <motion.p
            variants={staggerItem}
            className="font-label-mono text-label-mono text-surface-tint uppercase mt-3"
          >
            AUTHENTICATE // ACCESS YOUR VAULT
          </motion.p>
        </div>

        {/* ── Error Banner ── */}
        {error && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="border-b border-primary bg-surface px-container-padding py-3 flex justify-between items-center"
          >
            <span className="font-label-mono text-label-mono text-rose-500 uppercase">
              ⛔ {error}
            </span>
            <button
              onClick={clearError}
              className="text-rose-500 hover:text-primary text-lg leading-none cursor-pointer font-bold"
            >
              ×
            </button>
          </motion.div>
        )}

        {/* ── Form ── */}
        <form onSubmit={handleSubmit} className="p-container-padding flex flex-col gap-6">
          {/* Email */}
          <motion.div variants={staggerItem}>
            <label className="block font-label-bold text-label-bold uppercase mb-2 text-primary">
              EMAIL
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ARCHITECT@NEXGEN.IO"
              className="w-full border-t-0 border-l-0 border-r-0 border-b border-primary bg-transparent font-body-md text-body-md text-primary placeholder:text-surface-tint focus:border-b-2 focus:border-secondary focus:ring-0 p-0 pb-2 outline-none uppercase"
            />
          </motion.div>

          {/* Password */}
          <motion.div variants={staggerItem}>
            <label className="block font-label-bold text-label-bold uppercase mb-2 text-primary">
              PASSWORD
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full border-t-0 border-l-0 border-r-0 border-b border-primary bg-transparent font-body-md text-body-md text-primary placeholder:text-surface-tint focus:border-b-2 focus:border-secondary focus:ring-0 p-0 pb-2 outline-none"
            />
          </motion.div>

          {/* Submit */}
          <motion.div variants={staggerItem}>
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-4 border border-primary font-headline-md text-headline-md uppercase tracking-widest flex items-center justify-center gap-3 cursor-pointer transition-none ${
                isLoading
                  ? 'bg-surface-container-high text-surface-tint cursor-not-allowed'
                  : 'bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary'
              }`}
            >
              {isLoading ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-surface-tint border-t-transparent animate-spin" />
                  AUTHENTICATING...
                </>
              ) : (
                'ACCESS VAULT'
              )}
            </button>
          </motion.div>

          {/* Register link */}
          <motion.div variants={staggerItem} className="text-center">
            <span className="font-label-mono text-label-mono text-surface-tint uppercase">
              NO ACCOUNT?{' '}
            </span>
            <Link
              to="/register"
              className="font-label-bold text-label-bold text-secondary uppercase underline underline-offset-4 hover:text-primary"
            >
              REGISTER →
            </Link>
          </motion.div>
        </form>

        {/* ── Footer strip ── */}
        <div className="border-t border-primary px-container-padding py-3 bg-surface-container-low">
          <span className="font-label-mono text-label-mono text-surface-tint uppercase">
            ENCRYPTED TERMINAL // TLS 1.3
          </span>
        </div>
      </motion.div>
    </div>
  );
}
