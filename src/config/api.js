/**
 * Neuravia Centralized API Configuration & Helpers
 * Dynamically resolves API and Backend Base URLs from environment variables (.env)
 * Supports both Next.js (process.env.NEXT_PUBLIC_*) and Vite (import.meta.env.VITE_*)
 */

export const getApiUrl = () => {
  if (typeof process !== 'undefined' && process.env && process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace(/\/+$/, '');
  }
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) {
      return import.meta.env.VITE_API_URL.replace(/\/+$/, '');
    }
  } catch (e) {
    // ignore
  }
  return 'https://neuravia-backend.onrender.com/api';
};

export const getBackendBaseUrl = () => {
  const apiUrl = getApiUrl();
  return apiUrl.replace(/\/api\/?$/, '');
};

export const resolveImageUrl = (imgUrl, fallback = '') => {
  if (!imgUrl) return fallback;
  let cleanUrl = imgUrl.trim();
  if (/^https?:\/\/(localhost|127\.0\.0\.1):5000/i.test(cleanUrl)) {
    cleanUrl = cleanUrl.replace(/^https?:\/\/(localhost|127\.0\.0\.1):5000/i, getBackendBaseUrl());
  } else if (cleanUrl.startsWith('http://')) {
    cleanUrl = cleanUrl.replace(/^http:\/\//i, 'https://');
  }
  if (cleanUrl.startsWith('http://') || cleanUrl.startsWith('https://') || cleanUrl.startsWith('data:')) {
    return cleanUrl;
  }
  if (cleanUrl.startsWith('/uploads/')) {
    return `${getBackendBaseUrl()}${cleanUrl}`;
  }
  return cleanUrl;
};

export const API_BASE_URL = getApiUrl();
export const BACKEND_BASE_URL = getBackendBaseUrl();
