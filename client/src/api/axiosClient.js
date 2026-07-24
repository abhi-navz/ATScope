import axios from 'axios';

// baseURL is '/api' — in dev, Vite's proxy (vite.config.js) forwards this
// to the Express server; in prod, both are served from the same origin
// or VITE_API_BASE_URL is set to the deployed backend's URL.
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 60000, // AI analysis can take a while; upload is much faster
});

/**
 * Every backend error response has the shape { success: false, error: string }
 * (see server/middleware/errorHandler.js). This pulls that message out
 * consistently, or falls back to something generic for network-level
 * failures that never reached the server at all.
 */
export function getApiErrorMessage(error) {
  if (error.response?.data?.error) {
    return error.response.data.error;
  }
  if (error.code === 'ECONNABORTED') {
    return 'The request took too long. Please try again.';
  }
  if (!error.response) {
    return 'Could not reach the server. Check your connection and try again.';
  }
  return 'Something went wrong. Please try again.';
}