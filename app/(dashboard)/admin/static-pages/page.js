'use client';

import { useState, useEffect } from 'react';
import { useToast } from '../../../../context/ToastContext';
import { staticPagesApi } from '../../../../apis/adminApi';

const EMPTY_FORM = { editId: '', name: '', slug: '', content: '', status: 'Published' };

export default function StaticPagesPage() {
  const { showToast } = useToast();

  const [staticPages, setStaticPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(function () {
    staticPagesApi.list()
      .then(function (res) {
        setStaticPages((res.data || []).filter(Boolean));
      })
      .catch(function (err) {
        showToast(err.message || 'Failed to load pages.', 'error');
      })
      .finally(function () {
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function openNew() {
    setForm(EMPTY_FORM);
    setShowModal(true);
  }

  function openEdit(p) {
    setForm({
      editId: p.id,
      name: p.name,
      slug: p.slug,
      content: p.content || '',
      status: p.status
    });
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
  }

  function updateField(field, value) {
    setForm(function (prev) { return Object.assign({}, prev, { [field]: value }); });
  }

  function handleSave() {
    const name = form.name.trim();
    if (!name) {
      showToast('Enter a page title.', 'error');
      return;
    }
    const payload = {
      name: name,
      slug: form.slug.trim() || '/' + name.toLowerCase().replace(/\s+/g, '-'),
      content: form.content,
      status: form.status
    };

    if (form.editId) {
      staticPagesApi.update(form.editId, payload)
        .then(function (res) {
          setStaticPages(function (prev) {
            return prev.map(function (p) { return p.id === form.editId ? res.data : p; });
          });
          showToast('Page updated!', 'info');
          closeModal();
        })
        .catch(function (err) { showToast(err.message || 'Failed to update.', 'error'); });
    } else {
      staticPagesApi.create(payload)
        .then(function (res) {
          setStaticPages(function (prev) { return [...prev, res.data]; });
          showToast('Page created!', 'success');
          closeModal();
        })
        .catch(function (err) { showToast(err.message || 'Failed to create.', 'error'); });
    }
  }

  function handleDelete(id) {
    if (!confirm('Delete this page?')) return;
    staticPagesApi.remove(id)
      .then(function () {
        setStaticPages(function (prev) { return prev.filter(function (p) { return p.id !== id; }); });
        showToast('Deleted.', 'error');
      })
      .catch(function (err) { showToast(err.message || 'Failed to delete.', 'error'); });
  }

  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <h1>Static Pages</h1>
          <p>Manage About, Contact, Privacy and other pages</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>+ New Page</button>
      </div>

      <div className="scard">
        <div className="scard-head"><h2>All Pages</h2></div>
        {loading ? (
          <div style={{ padding: 30, textAlign: 'center', color: 'var(--muted)' }}>Loading pages...</div>
        ) : (
          <div id="static-pages-list">
            {staticPages.map(function (p) {
              return (
                <div className="static-page-item" key={p.id}>
                  <div className="sp-icon"><i className="fa-solid fa-file-lines"></i></div>
                  <div>
                    <div className="sp-name">{p.name}</div>
                    <div className="sp-slug">{p.slug}</div>
                  </div>
                  <span
                    className={'pill sp-status ' + (p.status === 'Published' ? 'pill-green' : 'pill-yellow')}
                    style={{ marginLeft: 'auto', marginRight: 12 }}
                  >
                    {p.status}
                  </span>
                  <div className="action-btns">
                    <button className="btn-icon edit" onClick={function () { openEdit(p); }}>
                      <i className="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button className="btn-icon del" onClick={function () { handleDelete(p.id); }}>
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </div>
              );
            })}
            {staticPages.length === 0 && (
              <div style={{ padding: 24, color: 'var(--muted)', textAlign: 'center' }}>
                No pages yet - click "+ New Page" to create your first one.
              </div>
            )}
          </div>
        )}
      </div>

      <div className="modal-overlay" id="static-page-modal" style={{ display: showModal ? 'flex' : 'none' }}>
        <div className="lc-modal">
          <div className="modal-head">
            <h3>{form.editId ? 'Edit Static Page' : 'New Static Page'}</h3>
            <button className="modal-close" onClick={closeModal}>x</button>
          </div>
          <div className="form-grid">
            <div className="fg full">
              <label>Page Title</label>
              <input
                type="text"
                placeholder="e.g. About Us"
                value={form.name}
                onChange={function (e) { updateField('name', e.target.value); }}
              />
            </div>
            <div className="fg full">
              <label>Slug</label>
              <input
                type="text"
                placeholder="/about"
                value={form.slug}
                onChange={function (e) { updateField('slug', e.target.value); }}
              />
            </div>
            <div className="fg full">
              <label>Content</label>
              <textarea
                style={{ minHeight: 120 }}
                placeholder="Page content..."
                value={form.content}
                onChange={function (e) { updateField('content', e.target.value); }}
              ></textarea>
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
              {form.editId ? 'Update Page' : 'Save Page'}
            </button>
            <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}