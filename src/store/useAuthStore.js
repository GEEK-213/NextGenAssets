import { create } from 'zustand';
import api from '../lib/axios';

/**
 * useAuthStore — Zustand store for authentication state.
 *
 * State shape:
 *   user       — the decoded user object from the backend (or null)
 *   token      — the raw JWT string (or null)
 *   isLoading  — true while an API call is in flight
 *   error      — error message string from the last failed request (or null)
 *
 * Actions:
 *   register(name, email, password) — POST /auth/register
 *   login(email, password)          — POST /auth/login
 *   logout()                        — clear everything
 *   clearError()                    — dismiss the error banner
 */

const useAuthStore = create((set) => ({
  // ── State ──
  user: JSON.parse(localStorage.getItem('nexgen_user')) || null,
  token: localStorage.getItem('nexgen_token') || null,
  isLoading: false,
  error: null,

  // ── Actions ──

  /**
   * Register a new user.
   * POST /auth/register
   * Body: { name, email, password }
   * Response: { token, user }
   */
  register: async (name, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.post('/auth/register', { name, email, password });
      const { token, user } = res.data;

      // Persist to localStorage so the Axios interceptor can read it
      localStorage.setItem('nexgen_token', token);
      localStorage.setItem('nexgen_user', JSON.stringify(user));

      set({ user, token, isLoading: false, error: null });
      return true; // Signal success so the component can navigate
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Registration failed. Try again.';
      set({ isLoading: false, error: message });
      return false;
    }
  },

  /**
   * Log in an existing user.
   * POST /auth/login
   * Body: { email, password }
   * Response: { token, user }
   */
  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.post('/auth/login', { email, password });
      const { token, user } = res.data;

      localStorage.setItem('nexgen_token', token);
      localStorage.setItem('nexgen_user', JSON.stringify(user));

      set({ user, token, isLoading: false, error: null });
      return true;
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Invalid credentials.';
      set({ isLoading: false, error: message });
      return false;
    }
  },

  /**
   * Log out — nuke everything.
   */
  logout: () => {
    localStorage.removeItem('nexgen_token');
    localStorage.removeItem('nexgen_user');
    set({ user: null, token: null, error: null });
  },

  /**
   * Dismiss the error banner without other side effects.
   */
  clearError: () => set({ error: null }),
}));

export default useAuthStore;
