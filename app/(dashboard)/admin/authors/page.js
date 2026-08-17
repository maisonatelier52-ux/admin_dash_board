'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useToast } from '../../../../context/ToastContext';
import { authorsApi, articlesApi, categoriesApi, mediaApi } from '../../../../apis/adminApi';

function initials(n) {
  return n.split(' ').map(function (p) { return p[0]; }).join('');
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const EMPTY_FORM = {
  editId: '',
  name: '',
  slug: '',
  gender: '',
  location: '',
  email: '',
  category: '',
  role: '',
  bio: '',
  aboutLong: '',
  image: '',
  slugManuallyEdited: false,
};

function AuthorsPageContent() {
  const { showToast } = useToast();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [authors, setAuthors] = useState([]);
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [mediaFiles, setMediaFiles] = useState([]);
  const [showMediaPicker, setShowMediaPicker] = useState(false);

  useEffect(function () {
    Promise.all([authorsApi.list(), articlesApi.list(), categoriesApi.list()])
      .then(function ([authRes, artRes, catRes]) {
        setAuthors((authRes.data || []).filter(Boolean));
        setArticles((artRes.data || []).filter(Boolean));
        setCategories((catRes.data || []).filter(Boolean));
      })
      .catch(function (err) {
        showToast(err.message || 'Failed to load authors.', 'error');
      })
      .finally(function () {
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(function () {
    if (searchParams.get('new')) {
      openNew();
      router.replace('/admin/authors');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  function updateField(key, value) {
    setForm(function (prev) {
      const next = Object.assign({}, prev, { [key]: value });
      // Keep the slug preview in sync with the name, unless the person has
      // deliberately typed their own slug - then leave it alone.
      if (key === 'name' && !prev.slugManuallyEdited) {
        next.slug = slugify(value);
      }
      if (key === 'slug') {
        next.slug = slugify(value);
        next.slugManuallyEdited = true;
      }
      return next;
    });
  }

  function openNew() {
    setForm(EMPTY_FORM);
    setShowModal(true);
  }

  function openEdit(a) {
    setForm({
      editId: a.id,
      name: a.name,
      slug: a.slug || '',
      gender: a.gender || '',
      location: a.location || '',
      email: a.email,
      category: a.category || '',
      role: a.role || '',
      bio: a.bio || '',
      aboutLong: a.aboutLong || '',
      image: a.image || '',
      slugManuallyEdited: true,
    });
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
  }

  function handleSave() {
    const name = form.name.trim();
    const email = form.email.trim();
    if (!name || !email) {
      showToast('Name and email required.', 'error');
      return;
    }

    const payload = {
      name: name,
      email: email,
      slug: form.slug,
      gender: form.gender,
      location: form.location,
      category: form.category,
      role: form.role,
      bio: form.bio,
      aboutLong: form.aboutLong,
      image: form.image,
    };

    if (form.editId) {
      authorsApi.update(form.editId, payload)
        .then(function (res) {
          setAuthors(function (prev) {
            return prev.map(function (a) { return a.id === form.editId ? res.data : a; });
          });
          showToast('Author updated!', 'info');
          closeModal();
        })
        .catch(function (err) { showToast(err.message || 'Failed to update.', 'error'); });
    } else {
      authorsApi.create(payload)
        .then(function (res) {
          setAuthors(function (prev) { return [...prev, res.data]; });
          showToast('Author added!', 'success');
          closeModal();
        })
        .catch(function (err) { showToast(err.message || 'Failed to create.', 'error'); });
    }
  }

  function handleDelete(id) {
    if (!confirm('Delete this author?')) return;
    authorsApi.remove(id)
      .then(function () {
        setAuthors(function (prev) { return prev.filter(function (a) { return a.id !== id; }); });
        showToast('Deleted.', 'error');
      })
      .catch(function (err) { showToast(err.message || 'Failed to delete.', 'error'); });
  }

  return (
    <div className="page active">
      <div className="scard">
        <div className="scard-head">
          <h2>Authors</h2>
          <button className="btn btn-primary btn-sm" onClick={openNew}>+ New Author</button>
        </div>

        {loading ? (
          <div style={{ padding: 30, textAlign: 'center', color: 'var(--muted)' }}>Loading authors...</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Articles</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {authors.map(function (a) {
                const count = articles.filter(function (x) { return x.author === a.name; }).length;
                return (
                  <tr key={a.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        {a.image ? (
                          <img src={a.image} alt="" style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
                        ) : (
                          <div className="a-avatar">{initials(a.name)}</div>
                        )}
                        <span style={{ fontWeight: 600 }}>{a.name}</span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--muted)' }}>{a.email}</td>
                    <td>{count}</td>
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
              {authors.length === 0 && (
                <tr>
                  <td colSpan={4} style={{ textAlign: 'center', padding: 24, color: 'var(--muted)' }}>
                    No authors yet - click "+ New Author" to add your first one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      <div className="modal-overlay" id="author-modal" style={{ display: showModal ? 'flex' : 'none' }}>
        <div className="lc-modal" style={{ maxWidth: 640 }}>
          <div className="modal-head">
            <h3>{form.editId ? 'Edit Author' : 'Add Author'}</h3>
            <button className="modal-close" onClick={closeModal}>x</button>
          </div>

          <div style={{ maxHeight: '65vh', overflowY: 'auto', paddingRight: 4 }}>
            <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em', margin: '4px 0 10px' }}>
              Basic Info
            </p>
            <div className="form-grid">
              <div className="fg">
                <label>Name *</label>
                <input
                  type="text"
                  placeholder="Full name"
                  value={form.name}
                  onChange={function (e) { updateField('name', e.target.value); }}
                />
              </div>
              <div className="fg">
                <label>Slug *</label>
                <input
                  type="text"
                  placeholder="author-slug"
                  value={form.slug}
                  onChange={function (e) { updateField('slug', e.target.value); }}
                />
                {form.slug && (
                  <span style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>/author/{form.slug}</span>
                )}
              </div>
              <div className="fg">
                <label>Gender</label>
                <select value={form.gender} onChange={function (e) { updateField('gender', e.target.value); }}>
                  <option value="">Not specified</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="fg">
                <label>Location</label>
                <input
                  type="text"
                  placeholder="City, Country"
                  value={form.location}
                  onChange={function (e) { updateField('location', e.target.value); }}
                />
              </div>
              <div className="fg">
                <label>Email *</label>
                <input
                  type="email"
                  placeholder="email@example.com"
                  value={form.email}
                  onChange={function (e) { updateField('email', e.target.value); }}
                />
              </div>
              <div className="fg">
                <label>Category</label>
                <select value={form.category} onChange={function (e) { updateField('category', e.target.value); }}>
                  <option value="">None</option>
                  {categories.map(function (c) {
                    return <option key={c.id} value={c.name}>{c.name}</option>;
                  })}
                </select>
                <span style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>Used to suggest this author on matching articles</span>
              </div>
              <div className="fg full">
                <label>Role / Title</label>
                <input
                  type="text"
                  placeholder="e.g. Senior Technology Correspondent"
                  value={form.role}
                  onChange={function (e) { updateField('role', e.target.value); }}
                />
              </div>
            </div>

            <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em', margin: '16px 0 10px' }}>
              Bio &amp; About
            </p>
            <div className="form-grid">
              <div className="fg full">
                <label>Short Bio</label>
                <textarea
                  rows={3}
                  placeholder="2-3 lines, shown near the profile photo"
                  value={form.bio}
                  onChange={function (e) { updateField('bio', e.target.value); }}
                />
              </div>
              <div className="fg full">
                <label>About (long form)</label>
                <textarea
                  rows={5}
                  placeholder="Shown on the author's full profile page"
                  value={form.aboutLong}
                  onChange={function (e) { updateField('aboutLong', e.target.value); }}
                />
              </div>

              <div className="fg full">
                <label>Photo</label>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  {form.image ? (
                    <img
                      src={form.image}
                      alt=""
                      style={{ width: 60, height: 60, borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--border)', flexShrink: 0 }}
                    />
                  ) : (
                    <div style={{
                      width: 60, height: 60, borderRadius: '50%', border: '1px dashed var(--border)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      color: 'var(--muted)', fontSize: '0.65rem',
                    }}>
                      No photo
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
                        <button type="button" className="btn btn-ghost btn-sm" onClick={function () { updateField('image', ''); }}>
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="form-foot">
            <button className="btn btn-primary" onClick={handleSave}>
              {form.editId ? 'Update Author' : 'Add Author'}
            </button>
            <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
          </div>
        </div>
      </div>

      <div className="modal-overlay" style={{ display: showMediaPicker ? 'flex' : 'none' }}>
        <div className="lc-modal">
          <div className="modal-head">
            <h3>Choose a Photo</h3>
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

export default function AuthorsPage() {
  return (
    <Suspense fallback={null}>
      <AuthorsPageContent />
    </Suspense>
  );
}
