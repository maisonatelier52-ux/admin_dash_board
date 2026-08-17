'use client';

import Link from 'next/link';
import { useData } from '../../../context/DataContext';
import { useToast } from '../../../context/ToastContext';

const CAT_PILL_MAP = {
  US: 'pill-blue',
  Weather: 'pill-cyan',
  Transportation: 'pill-orange',
  Immigration: 'pill-purple',
  Politics: 'pill-yellow',
  Health: 'pill-red'
};

function catPill(name) {
  return CAT_PILL_MAP[name] || 'pill-gray';
}

function fmtDate(d) {
  const dt = new Date(d);
  return dt.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
}

function initials(n) {
  return n.split(' ').map(function (p) { return p[0]; }).join('');
}

export default function Home() {
  const { articles, categories, authors, mediaFiles, deleteArticle } = useData();
  const { showToast } = useToast();

  const recent = [...articles].sort(function (a, b) {
    return b.date.localeCompare(a.date);
  }).slice(0, 5);

  function handleDelete(id) {
    if (!confirm('Delete this article?')) return;
    deleteArticle(id);
    showToast('Deleted.', 'error');
  }

  return (
    <div className="page active">
      <div className="stat-row">
        <div className="stat-card">
          <div className="stat-icon si-purple"><i className="fa-solid fa-file-lines"></i></div>
          <div className="stat-info">
            <div className="label">Articles</div>
            <div className="value">{articles.length}</div>
            <div className="sub">Across all categories</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon si-green"><i className="fa-solid fa-border-all"></i></div>
          <div className="stat-info">
            <div className="label">Categories</div>
            <div className="value">{categories.length}</div>
            <div className="sub">Active</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon si-orange"><i className="fa-solid fa-users"></i></div>
          <div className="stat-info">
            <div className="label">Authors</div>
            <div className="value">{authors.length}</div>
            <div className="sub">Contributors</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon si-blue"><i className="fa-solid fa-gift"></i></div>
          <div className="stat-info">
            <div className="label">Subscribers</div>
            <div className="value">1,284</div>
            <div className="sub">+48 this week</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon si-pink"><i className="fa-solid fa-comments"></i></div>
          <div className="stat-info">
            <div className="label">Comments</div>
            <div className="value">12</div>
            <div className="sub">Pending review</div>
          </div>
        </div>
      </div>

      <div className="dash-grid">
        <div className="scard">
          <div className="scard-head">
            <h2>Recent Articles</h2>
            <Link className="view-all" href="/admin/articles">View All</Link>
          </div>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recent.map(function (a, i) {
                return (
                  <tr key={a.id}>
                    <td style={{ color: 'var(--muted)', fontSize: '0.76rem' }}>{i + 1}</td>
                    <td>
                      <div className="art-thumb-wrap">
                        <div className="art-thumb">{a.category.charAt(0)}</div>
                        <span className="art-title">{a.title}</span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--muted)' }}>{a.author}</td>
                    <td><span className={'pill ' + catPill(a.category)}>{a.category}</span></td>
                    <td style={{ color: 'var(--muted)', fontSize: '0.76rem' }}>{fmtDate(a.date)}</td>
                    <td>
                      <div className="action-btns">
                        <Link className="btn-icon edit" href={'/admin/articles?edit=' + a.id}>
                          <i className="fa-solid fa-pen-to-square"></i>
                        </Link>
                        <a
                          className="btn-icon del"
                          style={{ cursor: 'pointer' }}
                          onClick={function () { handleDelete(a.id); }}
                        >
                          <i className="fa-solid fa-trash"></i>
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div>
          <div className="scard" style={{ marginBottom: 14 }}>
            <div className="scard-head"><h2>Quick Actions</h2></div>
            <div>
              <Link className="qa-btn primary" href="/admin/articles?new=1">
                <i className="fa-solid fa-plus"></i>New Article
              </Link>
              <Link className="qa-btn outline" href="/admin/categories?new=1">
                <i className="fa-solid fa-plus"></i>Add Category
              </Link>
              <Link className="qa-btn outline" href="/admin/authors?new=1">
                <i className="fa-solid fa-plus"></i>Add Author
              </Link>
              <Link className="qa-btn outline" href="/admin/media">
                <i className="fa-solid fa-cloud-arrow-up"></i>Upload Media
              </Link>
            </div>
          </div>

          <div className="scard">
            <div className="scard-head">
              <h2>Categories</h2>
              <Link className="view-all" href="/admin/categories">View All</Link>
            </div>
            <div className="cat-list">
              {categories.map(function (c) {
                const count = articles.filter(function (a) { return a.category === c.name; }).length;
                return (
                  <div className="cat-item" key={c.id}>
                    <span className="cat-dot" style={{ background: c.color }}></span>
                    <span className="cat-name">{c.name}</span>
                    <span className="cat-count">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="dash-grid-bottom">
        <div className="scard">
          <div className="scard-head">
            <h2>Authors</h2>
            <Link className="view-all" href="/admin/authors">View All</Link>
          </div>
          <div className="author-list">
            {authors.map(function (a) {
              const count = articles.filter(function (x) { return x.author === a.name; }).length;
              return (
                <div className="author-row" key={a.id}>
                  <div className="a-avatar">{initials(a.name)}</div>
                  <div>
                    <div className="a-name">{a.name}</div>
                    <div className="a-articles">{count} Articles</div>
                  </div>
                  <span className="a-email">{a.email}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="scard">
          <div className="scard-head">
            <h2>Media</h2>
            <Link className="view-all" href="/admin/media">View All</Link>
          </div>
          <div className="media-grid">
            {mediaFiles.slice(0, 12).map(function (m) {
              return (
                <div className="media-thumb" key={m.name}>
                  <img src={m.src} alt="" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
