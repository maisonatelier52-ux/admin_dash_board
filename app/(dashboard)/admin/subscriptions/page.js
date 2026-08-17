'use client';

import { useState, useEffect } from 'react';
import { useToast } from '../../../../context/ToastContext';
import { subscribersApi } from '../../../../apis/adminApi';

const SOURCE_LABELS = {
  header: 'Header',
  footer: 'Footer',
  sidebar: 'Sidebar',
  'cms-page': 'CMS Page',
  unknown: 'Unknown',
};

function formatDate(dateStr) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function SubscribersPage() {
  const { showToast } = useToast();
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  function loadSubscribers(searchTerm) {
    setLoading(true);
    subscribersApi.list(searchTerm)
      .then(function (res) { setSubscribers(res.data || []); })
      .catch(function (err) { showToast(err.message || 'Failed to load subscribers.', 'error'); })
      .finally(function () { setLoading(false); });
  }

  useEffect(function () {
    loadSubscribers('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(function () {
    const t = setTimeout(function () { loadSubscribers(search); }, 350);
    return function () { clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  function handleDelete(s) {
    if (!confirm('Remove "' + s.email + '" from your subscriber list?')) return;
    subscribersApi.remove(s.id)
      .then(function () {
        showToast('Subscriber removed.', 'error');
        loadSubscribers(search);
      })
      .catch(function (err) { showToast(err.message || 'Failed to remove subscriber.', 'error'); });
  }

  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <h1>Subscribers</h1>
          <p>Everyone who has signed up via your site&apos;s subscribe forms.</p>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
        <p style={{ color: 'var(--muted)', margin: 0 }}>
          {subscribers.length} {subscribers.length === 1 ? 'person has' : 'people have'} subscribed via the header, sidebar, footer, or CMS pages.
        </p>
        <div style={{ position: 'relative', minWidth: 260 }}>
          <i className="fa-solid fa-magnifying-glass" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', fontSize: '0.8rem' }}></i>
          <input
            type="text"
            placeholder="Search by email…"
            value={search}
            onChange={function (e) { setSearch(e.target.value); }}
            style={{ width: '100%', padding: '10px 14px 10px 34px', border: '1px solid var(--border)', borderRadius: 8, fontSize: '0.85rem' }}
          />
        </div>
      </div>

      <div className="scard">
        {loading ? (
          <p style={{ padding: '3rem', textAlign: 'center', color: 'var(--muted)' }}>Loading subscribers&hellip;</p>
        ) : subscribers.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <div style={{
              width: 64, height: 64, borderRadius: 16, background: 'var(--bg)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 18px', fontSize: '1.6rem', color: 'var(--muted)',
            }}>
              <i className="fa-solid fa-envelope"></i>
            </div>
            <h3 style={{ margin: '0 0 8px' }}>
              {search ? 'No matching subscribers' : 'No subscribers yet'}
            </h3>
            <p style={{ color: 'var(--muted)', margin: 0 }}>
              {search
                ? `No subscribers match "${search}".`
                : <>Once readers subscribe from the header, sidebar, or footer,<br />they&apos;ll show up here.</>}
            </p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Email</th>
                <th>Source</th>
                <th>Subscribed</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {subscribers.map(function (s) {
                return (
                  <tr key={s.id}>
                    <td>{s.email}</td>
                    <td>
                      <span className="pill pill-blue">{SOURCE_LABELS[s.source] || s.source}</span>
                    </td>
                    <td style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{formatDate(s.createdAt)}</td>
                    <td>
                      <a className="btn-icon del" style={{ cursor: 'pointer' }} onClick={function () { handleDelete(s); }}>
                        <i className="fa-solid fa-trash"></i>
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
