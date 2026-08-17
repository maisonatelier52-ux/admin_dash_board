'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useToast } from '../../../../context/ToastContext';
import { categoriesApi, articlesApi } from '../../../../apis/adminApi';

function CategoriesPageContent() {
  const { showToast } = useToast();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [categories, setCategories] = useState([]);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [editId, setEditId] = useState(null);

  // Load real categories (and articles, just to compute the "Articles" count column)
  useEffect(function () {
    Promise.all([categoriesApi.list(), articlesApi.list()])
      .then(function ([catRes, artRes]) {
        setCategories((catRes.data || []).filter(Boolean));
        setArticles((artRes.data || []).filter(Boolean));
      })
      .catch(function (err) {
        showToast(err.message || 'Failed to load categories.', 'error');
      })
      .finally(function () {
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(function () {
    if (searchParams.get('new')) {
      openNew();
      router.replace('/admin/categories');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  function openNew() {
    setEditId(null);
    setNameInput('');
    setShowModal(true);
  }

  function openEdit(c) {
    setEditId(c.id);
    setNameInput(c.name);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
  }

  function handleSave() {
    const name = nameInput.trim();
    if (!name) {
      showToast('Enter a name.', 'error');
      return;
    }

    if (editId) {
      categoriesApi.update(editId, name)
        .then(function (res) {
          setCategories(function (prev) {
            return prev.map(function (c) { return c.id === editId ? res.data : c; });
          });
          showToast('Category updated!', 'info');
          closeModal();
        })
        .catch(function (err) { showToast(err.message || 'Failed to update.', 'error'); });
    } else {
      categoriesApi.create(name)
        .then(function (res) {
          setCategories(function (prev) { return [...prev, res.data]; });
          showToast('Category added!', 'success');
          closeModal();
        })
        .catch(function (err) { showToast(err.message || 'Failed to create.', 'error'); });
    }
  }

  function handleDelete(id) {
    if (!confirm('Delete this category?')) return;
    categoriesApi.remove(id)
      .then(function () {
        setCategories(function (prev) { return prev.filter(function (c) { return c.id !== id; }); });
        showToast('Deleted.', 'error');
      })
      .catch(function (err) { showToast(err.message || 'Failed to delete.', 'error'); });
  }

  return (
    <div className="page active">
      <div className="scard">
        <div className="scard-head">
          <h2>Categories</h2>
          <button className="btn btn-primary btn-sm" onClick={openNew}>+ New Category</button>
        </div>

        {loading ? (
          <div style={{ padding: 30, textAlign: 'center', color: 'var(--muted)' }}>Loading categories...</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Slug</th>
                <th>Articles</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map(function (c) {
                const count = articles.filter(function (a) { return a.category === c.name; }).length;
                return (
                  <tr key={c.id}>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ width: 7, height: 7, borderRadius: '50%', background: c.color, display: 'inline-block' }}></span>
                        {c.name}
                      </span>
                    </td>
                    <td style={{ color: 'var(--muted)' }}>{c.slug}</td>
                    <td>{count}</td>
                    <td>
                      <div className="action-btns">
                        <button className="btn-icon edit" onClick={function () { openEdit(c); }}>
                          <i className="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button className="btn-icon del" onClick={function () { handleDelete(c.id); }}>
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {categories.length === 0 && (
                <tr>
                  <td colSpan={4} style={{ textAlign: 'center', padding: 24, color: 'var(--muted)' }}>
                    No categories yet - click "+ New Category" to create your first one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      <div className="modal-overlay" id="cat-modal" style={{ display: showModal ? 'flex' : 'none' }}>
        <div className="lc-modal">
          <div className="modal-head">
            <h3>{editId ? 'Edit Category' : 'New Category'}</h3>
            <button className="modal-close" onClick={closeModal}>x</button>
          </div>
          <div className="form-grid">
            <div className="fg full">
              <label>Category Name</label>
              <input
                type="text"
                placeholder="e.g. Technology"
                value={nameInput}
                onChange={function (e) { setNameInput(e.target.value); }}
              />
            </div>
          </div>
          <div className="form-foot">
            <button className="btn btn-primary" onClick={handleSave}>
              {editId ? 'Update' : 'Save'}
            </button>
            <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CategoriesPage() {
  return (
    <Suspense fallback={null}>
      <CategoriesPageContent />
    </Suspense>
  );
}