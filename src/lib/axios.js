import axios from 'axios';

/**
 * axios.js — Pre-configured Axios instance for the NexGen Assets API.
 *
 * HOW THE INTERCEPTOR WORKS:
 * ─────────────────────────
 * Every time you call api.get(), api.post(), etc., Axios fires the
 * request interceptor BEFORE the request leaves the browser.
 *
 * The interceptor does one thing:
 *   1. Reads the JWT token from localStorage
 *   2. If it exists, attaches it as `Authorization: Bearer <token>`
 *
 * This means you NEVER need to manually pass the token in your
 * components. Every authenticated request gets it for free.
 *
 * If the token doesn't exist (user not logged in), the header
 * is simply not attached — the backend returns 401.
 */

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── Request Interceptor: auto-attach JWT ──
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('nexgen_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response Interceptor: handle 401 globally ──
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If the server returns 401 (Unauthorized), the token is expired/invalid.
    // Clear it and redirect to login.
    if (error.response?.status === 401) {
      localStorage.removeItem('nexgen_token');
      // Only redirect if we're not already on the login page
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
