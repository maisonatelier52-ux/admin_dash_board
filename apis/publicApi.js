// Server-side fetch helpers for the public-facing site (app/(site)/*).
// These call the no-auth /api/public/* endpoints and are safe to use
// inside React Server Components (no browser-only APIs, no localStorage).

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function publicGet(path, fallback = null) {
  try {
    const res = await fetch(`${API_BASE_URL}/public${path}`, {
      // Public site pages should always show fresh content after an admin
      // save, so we skip Next's fetch cache rather than risk stale data.
      cache: 'no-store',
    });
    if (!res.ok) return fallback;
    const payload = await res.json();
    return payload && payload.success ? payload.data : fallback;
  } catch {
    // Backend not reachable — degrade gracefully so the page still renders.
    return fallback;
  }
}

export const publicApi = {
  getArticles: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return publicGet(`/articles${qs ? `?${qs}` : ''}`, []);
  },
  getArticleBySlug: (slug) => publicGet(`/articles/${encodeURIComponent(slug)}`, null),
  getCategories: () => publicGet('/categories', []),
  getCategoryBySlug: (slug) => publicGet(`/categories/${encodeURIComponent(slug)}`, null),
  getAuthors: () => publicGet('/authors', []),
  getAuthorBySlug: (slug) => publicGet(`/authors/${encodeURIComponent(slug)}`, null),
  getHomepage: () => publicGet('/homepage', { blocks: [], hpSections: [], hpSettings: {} }),
  getHeader: () => publicGet('/header', {}),
  getFooter: () => publicGet('/footer', {}),
  getPageBuilder: (type) => publicGet(`/page-builder/${type}`, {}),
};

export default publicApi;
