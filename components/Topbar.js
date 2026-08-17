'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';

const PAGE_TITLES = {
  '/': 'Dashboard',
  '/articles': 'Articles',
  '/categories': 'Categories',
  '/authors': 'Authors',
  '/comments': 'Comments',
  '/media': 'Media Library',
  '/slides': 'Slides',
  '/static-pages': 'Static Pages',
  '/homepage': 'Homepage Builder',
  '/header-builder': 'Header Builder',
  '/footer-builder': 'Footer Builder',
  '/article-page-builder': 'Article Page Builder',
  '/category-page-builder': 'Category Page Builder',
  '/author-page-builder': 'Author Page Builder',
  '/ads': 'Ads',
  '/social-media': 'Social Media',
  '/subscriptions': 'Subscriptions',
  '/audience': 'Audience',
  '/sitemap-robots': 'Sitemap & Robots'
};

function initials(name) {
  if (!name) return 'A';
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function Topbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { admin, logout } = useAuth();
  const title = PAGE_TITLES[pathname] || '';

  async function handleLogout() {
    await logout();
    router.replace('/login');
  }

  return (
    <div className="topbar">
      <div className="topbar-breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Admin</span>
        <i className="fa-solid fa-chevron-right" style={{ fontSize: '0.65rem', color: 'var(--muted)' }}></i>
        <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{title}</span>
      </div>
      <div className="topbar-actions" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16 }}>
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="btn btn-ghost btn-sm"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, textDecoration: 'none' }}
        >
          <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: '0.75rem' }}></i>
          Live Site
        </a>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className="t-avatar">{initials(admin?.name)}</div>
          <span className="t-name">{admin?.name || 'Admin'}</span>
        </div>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={handleLogout}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
        >
          <i className="fa-solid fa-right-from-bracket" style={{ fontSize: '0.75rem' }}></i>
          Logout
        </button>
      </div>
    </div>
  );
}