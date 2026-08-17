// Central fetch wrapper for the Admin Panel -> Express API calls.
// Every admin API call should go through `request()` below so the auth
// header and error handling stay in one place.

import { getToken, clearSession } from '../lib/adminSession';

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  const headers = isFormData ? {} : { 'Content-Type': 'application/json' };

  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    // FormData sets its own multipart Content-Type (with boundary) automatically -
    // we must NOT set Content-Type ourselves or the boundary gets lost.
    body: isFormData ? body : (body ? JSON.stringify(body) : undefined),
    cache: 'no-store',
  });

  let payload = null;
  try {
    payload = await res.json();
  } catch {
    // non-JSON response
  }

  if (res.status === 401 && auth) {
    clearSession();
    if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
      window.location.assign('/login');
    }
  }

  if (!res.ok) {
    const message = (payload && payload.message) || `Request failed (${res.status})`;
    throw new Error(message);
  }

  return payload;
}

// ─── Auth ───────────────────────────────────────────────────────────────────
export const authApi = {
  login: (email, password) => request('/auth/login', { method: 'POST', body: { email, password }, auth: false }),
  me: () => request('/auth/me'),
  logout: () => request('/auth/logout', { method: 'POST' }),
  changePassword: (currentPassword, newPassword) =>
    request('/auth/change-password', { method: 'PUT', body: { currentPassword, newPassword } }),
};

// ─── Articles ───────────────────────────────────────────────────────────────
export const articlesApi = {
  list: () => request('/admin/articles'),
  create: (data) => request('/admin/articles', { method: 'POST', body: data }),
  update: (id, data) => request(`/admin/articles/${id}`, { method: 'PUT', body: data }),
  remove: (id) => request(`/admin/articles/${id}`, { method: 'DELETE' }),
};

// ─── Categories ─────────────────────────────────────────────────────────────
export const categoriesApi = {
  list: () => request('/admin/categories'),
  create: (name) => request('/admin/categories', { method: 'POST', body: { name } }),
  update: (id, name) => request(`/admin/categories/${id}`, { method: 'PUT', body: { name } }),
  remove: (id) => request(`/admin/categories/${id}`, { method: 'DELETE' }),
};

// ─── Authors ──────────────────────────────────────────────────────────────
export const authorsApi = {
  list: () => request('/admin/authors'),
  create: (payload) => request('/admin/authors', { method: 'POST', body: payload }),
  update: (id, payload) => request(`/admin/authors/${id}`, { method: 'PUT', body: payload }),
  remove: (id) => request(`/admin/authors/${id}`, { method: 'DELETE' }),
};

// ─── Media ────────────────────────────────────────────────────────────────
export const mediaApi = {
  list: () => request('/admin/media'),
  upload: (files) => {
    const formData = new FormData();
    Array.from(files).forEach((file) => formData.append('files', file));
    return request('/admin/media/upload', { method: 'POST', body: formData });
  },
  remove: (id) => request(`/admin/media/${id}`, { method: 'DELETE' }),
  removeMany: (ids) => request('/admin/media', { method: 'DELETE', body: { ids } }),
};

// ─── Slides ───────────────────────────────────────────────────────────────
export const slidesApi = {
  list: () => request('/admin/slides'),
  create: (data) => request('/admin/slides', { method: 'POST', body: data }),
  update: (id, data) => request(`/admin/slides/${id}`, { method: 'PUT', body: data }),
  remove: (id) => request(`/admin/slides/${id}`, { method: 'DELETE' }),
};

// ─── Static Pages ─────────────────────────────────────────────────────────
export const staticPagesApi = {
  list: () => request('/admin/pages'),
  create: (data) => request('/admin/pages', { method: 'POST', body: data }),
  update: (id, data) => request(`/admin/pages/${id}`, { method: 'PUT', body: data }),
  remove: (id) => request(`/admin/pages/${id}`, { method: 'DELETE' }),
};

// ─── Homepage ─────────────────────────────────────────────────────────────
export const homepageApi = {
  get: () => request('/admin/homepage'),
  save: (data) => request('/admin/homepage', { method: 'PUT', body: data }),
};

// ─── Header Builder ───────────────────────────────────────────────────────
export const headerApi = {
  get: () => request('/admin/header'),
  save: (data) => request('/admin/header', { method: 'PUT', body: data }),
};

// ─── Footer Builder ───────────────────────────────────────────────────────
export const footerApi = {
  get: () => request('/admin/footer'),
  save: (data) => request('/admin/footer', { method: 'PUT', body: data }),
};

// ─── Article / Category / Author Page Builders ─────────────────────────────
// type is one of: 'article' | 'category' | 'author'
export const pageBuilderApi = {
  get: (type) => request(`/admin/page-builder/${type}`),
  save: (type, data) => request(`/admin/page-builder/${type}`, { method: 'PUT', body: data }),
};

// ─── Dashboard ──────────────────────────────────────────────────────────────
export const dashboardApi = {
  stats: () => request('/admin/dashboard/stats'),
  activity: (limit) => request(`/admin/dashboard/activity${limit ? `?limit=${limit}` : ''}`),
};

// ─── Users & Roles ──────────────────────────────────────────────────────────
export const usersApi = {
  list: () => request('/admin/users'),
  create: (data) => request('/admin/users', { method: 'POST', body: data }),
  update: (id, data) => request(`/admin/users/${id}`, { method: 'PUT', body: data }),
  remove: (id) => request(`/admin/users/${id}`, { method: 'DELETE' }),
};

// ─── Subscribers ────────────────────────────────────────────────────────────
export const subscribersApi = {
  list: (search) => request(`/admin/subscribers${search ? `?search=${encodeURIComponent(search)}` : ''}`),
  remove: (id) => request(`/admin/subscribers/${id}`, { method: 'DELETE' }),
};

export default request;