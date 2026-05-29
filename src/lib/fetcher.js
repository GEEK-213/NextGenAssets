import api from './axios';

/**
 * fetcher.js — Generic fetcher for SWR using our configured Axios instance.
 * Automatically attaches the JWT via the interceptor in axios.js.
 * Returns only the data portion of the response.
 */
export const fetcher = (url) => api.get(url).then((res) => res.data);
