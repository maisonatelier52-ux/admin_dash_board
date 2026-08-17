'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';

export default function Sidebar() {
  const pathname = usePathname();
  const { comments } = useData();
  const [articlesOpen, setArticlesOpen] = useState(
    pathname.startsWith('/admin/articles') || pathname.startsWith('/admin/categories') || pathname.startsWith('/admin/authors')
  );
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty('--sw', collapsed ? '72px' : '260px');
  }, [collapsed]);

  const isActive = (path) => pathname === path;

  return (
    <aside className={"sidebar " + (collapsed ? 'collapsed' : '')}>
      <div className="brand">
        <div className="brand-icon"><i className="fa-solid fa-circle"></i></div>
        <div>
          <div className="brand-name">Latam Chronicle</div>
          <div className="brand-sub">Admin Panel</div>
        </div>
      </div>

      <div className="nav-section">
        <div className="nav-label">Main</div>
        <Link className={"nav-item " + (isActive('/admin') ? 'active' : '')} href="/admin">
          <i className="fa-solid fa-border-all"></i><span>Dashboard</span>
        </Link>
      </div>

      <div className="nav-section">
        <div className="nav-label">Content</div>
        <a
          className={"nav-item " + (articlesOpen ? 'open' : '')}
          onClick={() => setArticlesOpen(!articlesOpen)}
          style={{ cursor: 'pointer' }}
        >
          <i className="fa-solid fa-list"></i><span>Articles</span>
          <i className="fa-solid fa-chevron-down chevron"></i>
        </a>
        <div className="nav-sub" style={{ display: articlesOpen ? 'block' : 'none' }}>
          <Link className={"nav-item " + (isActive('/admin/articles') ? 'active' : '')} href="/admin/articles">
            <span>All Articles</span>
          </Link>
          <Link className="nav-item" href="/admin/articles?new=1">
            <span>Add New Article</span>
          </Link>
          <Link className={"nav-item " + (isActive('/admin/categories') ? 'active' : '')} href="/admin/categories">
            <span>Categories</span>
          </Link>
          <Link className={"nav-item " + (isActive('/admin/authors') ? 'active' : '')} href="/admin/authors">
            <span>Authors</span>
          </Link>
        </div>
        <Link className={"nav-item " + (isActive('/admin/comments') ? 'active' : '')} href="/admin/comments">
          <i className="fa-solid fa-comments"></i><span>Comments</span><span className="badge">{comments.length}</span>
        </Link>
        <Link className={"nav-item " + (isActive('/admin/media') ? 'active' : '')} href="/admin/media">
          <i className="fa-solid fa-image"></i><span>Media Upload</span>
        </Link>
        <Link className={"nav-item " + (isActive('/admin/slides') ? 'active' : '')} href="/admin/slides">
          <i className="fa-solid fa-display"></i><span>Slides</span>
        </Link>
        <Link className={"nav-item " + (isActive('/admin/static-pages') ? 'active' : '')} href="/admin/static-pages">
          <i className="fa-solid fa-file-lines"></i><span>Static Pages</span>
        </Link>
      </div>

      <div className="nav-section">
        <div className="nav-label">Site</div>
        <Link className={"nav-item " + (isActive('/admin/homepage') ? 'active' : '')} href="/admin/homepage">
          <i className="fa-solid fa-house"></i><span>Homepage</span>
        </Link>
        <Link className={"nav-item " + (isActive('/admin/header-builder') ? 'active' : '')} href="/admin/header-builder">
          <i className="fa-solid fa-window-maximize"></i><span>Header Builder</span>
        </Link>
        <Link className={"nav-item " + (isActive('/admin/footer-builder') ? 'active' : '')} href="/admin/footer-builder">
          <i className="fa-solid fa-table-cells"></i><span>Footer Builder</span>
        </Link>
        <Link className={"nav-item " + (isActive('/admin/article-page-builder') ? 'active' : '')} href="/admin/article-page-builder">
          <i className="fa-solid fa-newspaper"></i><span>Article Page Builder</span>
        </Link>
        <Link className={"nav-item " + (isActive('/admin/category-page-builder') ? 'active' : '')} href="/admin/category-page-builder">
          <i className="fa-solid fa-object-group"></i><span>Category Page Builder</span>
        </Link>
        <Link className={"nav-item " + (isActive('/admin/author-page-builder') ? 'active' : '')} href="/admin/author-page-builder">
          <i className="fa-solid fa-id-card"></i><span>Author Page Builder</span>
        </Link>
      </div>

      <div className="nav-section">
        <div className="nav-label">Audience</div>
        <Link className={"nav-item " + (isActive('/admin/subscriptions') ? 'active' : '')} href="/admin/subscriptions">
          <i className="fa-solid fa-envelope"></i><span>Subscribers</span>
        </Link>
      </div>

      <div className="nav-section">
        <div className="nav-label">Settings</div>
        <Link className={"nav-item " + (isActive('/admin/users') ? 'active' : '')} href="/admin/users">
          <i className="fa-solid fa-users-gear"></i><span>Users</span>
        </Link>
        <Link className={"nav-item " + (isActive('/admin/sitemap-robots') ? 'active' : '')} href="/admin/sitemap-robots">
          <i className="fa-solid fa-sitemap"></i><span>Sitemap &amp; Robots</span>
        </Link>
      </div>

      <div className="sidebar-footer">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="live-site-pill"
        >
          <i className="fa-solid fa-arrow-up-right-from-square"></i>
          <span>View live site</span>
        </a>

        <div className="footer-divider"></div>

        <button
          type="button"
          className="collapse-row"
          onClick={() => setCollapsed(!collapsed)}
        >
          <span className="collapse-icon-box">
            <i className={"fa-solid " + (collapsed ? 'fa-chevron-right' : 'fa-chevron-left')}></i>
          </span>
          <span>Collapse</span>
        </button>

        <div className="footer-divider"></div>

        <div className="sidebar-user">
          <div className="s-avatar">SA</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="s-user-name">Super Admin</div>
            <div className="s-user-email">admin@latamchronicle</div>
          </div>
          <button
            type="button"
            className="logout-icon-btn"
            onClick={() => confirm('Log out?')}
            title="Logout"
          >
            <i className="fa-solid fa-arrow-right-from-bracket"></i>
          </button>
        </div>
      </div>
    </aside>
  );
}