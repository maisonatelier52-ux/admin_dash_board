'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useToast } from '../../../../context/ToastContext';
import { articlesApi, categoriesApi, authorsApi, mediaApi } from '../../../../apis/adminApi';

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

const EMPTY_FORM = {
  editId: '',
  title: '',
  content: '',
  category: '',
  author: '',
  status: 'Published',
  image: ''
};

function ArticlesContent() {
  const { showToast } = useToast();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [searchText, setSearchText] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [mediaFiles, setMediaFiles] = useState([]);
  const [showMediaPicker, setShowMediaPicker] = useState(false);

  // Load real articles, categories, and authors from the database on page load
  useEffect(function () {
    Promise.all([articlesApi.list(), categoriesApi.list(), authorsApi.list()])
      .then(function ([artRes, catRes, authRes]) {
        setArticles((artRes.data || []).filter(Boolean));
        setCategories((catRes.data || []).filter(Boolean));
        setAuthors((authRes.data || []).filter(Boolean));
        setLoadError('');
      })
      .catch(function (err) {
        setLoadError(err.message || 'Failed to load articles.');
        showToast(err.message || 'Failed to load articles.', 'error');
      })
      .finally(function () {
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Open modal automatically if arriving via ?new=1 or ?edit=<id> (from Dashboard/Sidebar links)
  useEffect(function () {
    const editId = searchParams.get('edit');
    const isNew = searchParams.get('new');

    if (editId) {
      const a = articles.filter(Boolean).find(function (x) { return String(x.id) === editId; });
      if (a) {
        setForm({
          editId: a.id,
          title: a.title,
          content: a.content || '',
          category: a.category,
          author: a.author,
          status: a.status,
          image: a.image || ''
        });
        setShowModal(true);
      }
      router.replace('/admin/articles');
    } else if (isNew) {
      openNew();
      router.replace('/admin/articles');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, articles]);

  const filtered = articles.filter(Boolean).filter(function (a) {
    const mt = a.title.toLowerCase().includes(searchText.toLowerCase()) ||
      a.author.toLowerCase().includes(searchText.toLowerCase());
    const mc = !catFilter || a.category === catFilter;
    return mt && mc;
  });

  function openNew() {
    setForm({
      editId: '',
      title: '',
      content: '',
      category: categories[0] ? categories[0].name : '',
      author: authors[0] ? authors[0].name : '',
      status: 'Published',
      image: ''
    });
    setShowModal(true);
  }

  function openEdit(a) {
    setForm({
      editId: a.id,
      title: a.title,
      content: a.content || '',
      category: a.category,
      author: a.author,
      status: a.status,
      image: a.image || ''
    });
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
  }

  function handleSave() {
    const title = form.title.trim();
    if (!title) {
      showToast('Please enter a title.', 'error');
      return;
    }

    const payload = {
      title: title,
      category: form.category,
      author: form.author,
      status: form.status,
      content: form.content,
      image: form.image
    };

    if (form.editId) {
      articlesApi.update(form.editId, payload)
        .then(function (res) {
          setArticles(function (prev) {
            return prev.map(function (a) { return a.id === form.editId ? res.data : a; });
          });
          closeModal();
          showToast('Article updated!', 'info');
        })
        .catch(function (err) {
          showToast(err.message || 'Failed to update article.', 'error');
        });
    } else {
      articlesApi.create(payload)
        .then(function (res) {
          if (!res || !res.data) {
            showToast('Article saved, but the response was empty - refreshing list...', 'error');
            articlesApi.list().then(function (r) { setArticles(r.data || []); });
            closeModal();
            return;
          }
          setArticles(function (prev) { return [res.data, ...prev]; });
          closeModal();
          showToast('Article published!', 'success');
        })
        .catch(function (err) {
          showToast(err.message || 'Failed to create article.', 'error');
        });
    }
  }

  function handleDelete(id) {
    if (!confirm('Delete this article?')) return;
    articlesApi.remove(id)
      .then(function () {
        setArticles(function (prev) { return prev.filter(function (a) { return a.id !== id; }); });
        showToast('Deleted.', 'error');
      })
      .catch(function (err) {
        showToast(err.message || 'Failed to delete article.', 'error');
      });
  }

  function updateField(field, value) {
    setForm(function (prev) {
      return Object.assign({}, prev, { [field]: value });
    });
  }

  return (
    <div className="page active">
      <div className="scard">
        <div className="scard-head">
          <h2>All Articles</h2>
          <button className="btn btn-primary btn-sm" onClick={openNew}>+ New Article</button>
        </div>
        <div className="toolbar">
          <div className="search-wrap">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchText}
              onChange={function (e) { setSearchText(e.target.value); }}
            />
          </div>
          <select
            className="filter-sel"
            value={catFilter}
            onChange={function (e) { setCatFilter(e.target.value); }}
          >
            <option value="">All Categories</option>
            {categories.map(function (c) {
              return <option key={c.id}>{c.name}</option>;
            })}
          </select>
        </div>

        {loading ? (
          <div style={{ padding: 30, textAlign: 'center', color: 'var(--muted)' }}>Loading articles...</div>
        ) : loadError ? (
          <div style={{ padding: 30, textAlign: 'center', color: '#ef4444' }}>
            Could not load articles: {loadError}
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(function (a, i) {
                return (
                  <tr key={a.id}>
                    <td style={{ color: 'var(--muted)', fontSize: '0.76rem' }}>{i + 1}</td>
                    <td>
                      <div className="art-thumb-wrap">
                        <div className="art-thumb">{a.category ? a.category.charAt(0) : '?'}</div>
                        <span className="art-title">{a.title}</span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--muted)' }}>{a.author}</td>
                    <td><span className={'pill ' + catPill(a.category)}>{a.category}</span></td>
                    <td style={{ color: 'var(--muted)', fontSize: '0.76rem' }}>{fmtDate(a.date)}</td>
                    <td>
                      <div className="action-btns">
                        <button className="btn-icon edit" onClick={function () { openEdit(a); }}>
                          <i className="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button className="btn-icon del" onClick={function () { handleDelete(a.id); }}>
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: 24, color: 'var(--muted)' }}>
                    No articles yet - click "+ New Article" to create your first one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      <div className="modal-overlay" id="article-modal" style={{ display: showModal ? 'flex' : 'none' }}>
        <div className="lc-modal">
          <div className="modal-head">
            <h3 id="article-modal-title">{form.editId ? 'Edit Article' : 'New Article'}</h3>
            <button className="modal-close" onClick={closeModal}>x</button>
          </div>
          <div className="form-grid">
            <div className="fg full">
              <label>Title</label>
              <input
                type="text"
                value={form.title}
                placeholder="Article title..."
                onChange={function (e) { updateField('title', e.target.value); }}
              />
            </div>
            <div className="fg">
              <label>Category</label>
              <select
                value={form.category}
                onChange={function (e) { updateField('category', e.target.value); }}
              >
                {categories.map(function (c) {
                  return <option key={c.id}>{c.name}</option>;
                })}
              </select>
            </div>
            <div className="fg">
              <label>Author</label>
              <select
                value={form.author}
                onChange={function (e) { updateField('author', e.target.value); }}
              >
                {authors.map(function (au) {
                  return <option key={au.id}>{au.name}</option>;
                })}
              </select>
            </div>
            <div className="fg full">
              <label>Content</label>
              <textarea
                value={form.content}
                placeholder="Write your article..."
                onChange={function (e) { updateField('content', e.target.value); }}
              ></textarea>
            </div>
            <div className="fg full">
              <label>Featured Image</label>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                {form.image ? (
                  <img
                    src={form.image}
                    alt=""
                    style={{ width: 90, height: 60, objectFit: 'cover', borderRadius: 6, border: '1px solid var(--border)', flexShrink: 0 }}
                  />
                ) : (
                  <div style={{
                    width: 90, height: 60, borderRadius: 6, border: '1px dashed var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    color: 'var(--muted)', fontSize: '0.7rem',
                  }}>
                    No image
                  </div>
                )}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <input
                    type="text"
                    value={form.image}
                    placeholder="Paste an image URL, or choose from media library..."
                    onChange={function (e) { updateField('image', e.target.value); }}
                  />
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={function () {
                        mediaApi.list()
                          .then(function (res) { setMediaFiles(res.data || []); })
                          .catch(function () { setMediaFiles([]); });
                        setShowMediaPicker(true);
                      }}
                    >
                      <i className="fa-solid fa-photo-film"></i> Choose from Media Library
                    </button>
                    {form.image && (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={function () { updateField('image', ''); }}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="fg">
              <label>Status</label>
              <select
                value={form.status}
                onChange={function (e) { updateField('status', e.target.value); }}
              >
                <option>Published</option>
                <option>Draft</option>
              </select>
            </div>
          </div>
          <div className="form-foot">
            <button className="btn btn-primary" onClick={handleSave}>
              {form.editId ? 'Update' : 'Publish'}
            </button>
            <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
          </div>
        </div>
      </div>

      <div className="modal-overlay" style={{ display: showMediaPicker ? 'flex' : 'none' }}>
        <div className="lc-modal">
          <div className="modal-head">
            <h3>Choose an Image</h3>
            <button className="modal-close" onClick={function () { setShowMediaPicker(false); }}>x</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: 10, maxHeight: 360, overflowY: 'auto', padding: 4 }}>
            {mediaFiles.length === 0 && (
              <p style={{ color: 'var(--muted)', gridColumn: '1 / -1' }}>
                No media uploaded yet. Go to Media Upload to add images first.
              </p>
            )}
            {mediaFiles.map(function (m) {
              return (
                <button
                  key={m.id || m.name}
                  type="button"
                  onClick={function () {
                    updateField('image', m.src || m.url);
                    setShowMediaPicker(false);
                  }}
                  style={{ padding: 0, border: '1px solid var(--border)', borderRadius: 6, overflow: 'hidden', cursor: 'pointer', background: 'none' }}
                >
                  <img src={m.src || m.url} alt="" style={{ width: '100%', height: 70, objectFit: 'cover', display: 'block' }} />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ArticlesPage() {
  return (
    <Suspense fallback={null}>
      <ArticlesContent />
    </Suspense>
  );
}