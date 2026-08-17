'use client';

import { useState, useEffect } from 'react';
import { useToast } from '../../../../context/ToastContext';
import { slidesApi } from '../../../../apis/adminApi';

const EMPTY_FORM = { editId: '', title: '', sub: '', img: '', btnText: '', btnLink: '' };

export default function SlidesPage() {
  const { showToast } = useToast();

  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(function () {
    slidesApi.list()
      .then(function (res) {
        setSlides((res.data || []).filter(Boolean));
      })
      .catch(function (err) {
        showToast(err.message || 'Failed to load slides.', 'error');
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

  function openEdit(s) {
    setForm({
      editId: s.id,
      title: s.title,
      sub: s.sub,
      img: s.img,
      btnText: s.btnText || '',
      btnLink: s.btnLink || ''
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
    const title = form.title.trim();
    if (!title) {
      showToast('Enter a slide title.', 'error');
      return;
    }
    const payload = {
      title: title,
      sub: form.sub.trim(),
      img: form.img.trim(),
      btnText: form.btnText.trim(),
      btnLink: form.btnLink.trim()
    };

    if (form.editId) {
      slidesApi.update(form.editId, payload)
        .then(function (res) {
          setSlides(function (prev) {
            return prev.map(function (s) { return s.id === form.editId ? res.data : s; });
          });
          showToast('Slide updated!', 'info');
          closeModal();
        })
        .catch(function (err) { showToast(err.message || 'Failed to update.', 'error'); });
    } else {
      slidesApi.create(payload)
        .then(function (res) {
          setSlides(function (prev) { return [...prev, res.data]; });
          showToast('Slide added!', 'success');
          closeModal();
        })
        .catch(function (err) { showToast(err.message || 'Failed to create.', 'error'); });
    }
  }

  function handleDelete(id) {
    if (!confirm('Delete this slide?')) return;
    slidesApi.remove(id)
      .then(function () {
        setSlides(function (prev) { return prev.filter(function (s) { return s.id !== id; }); });
        showToast('Deleted.', 'error');
      })
      .catch(function (err) { showToast(err.message || 'Failed to delete.', 'error'); });
  }

  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <h1>Slides</h1>
          <p>Manage homepage slideshow banners</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>+ New Slide</button>
      </div>

      <div className="scard">
        <div className="scard-head">
          <h2>All Slides</h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Drag to reorder</span>
        </div>

        {loading ? (
          <div style={{ padding: 30, textAlign: 'center', color: 'var(--muted)' }}>Loading slides...</div>
        ) : (
          <div className="slides-grid" id="slides-grid">
            {slides.map(function (s, i) {
              return (
                <div className="slide-card" key={s.id}>
                  <div
                    className="slide-thumb"
                    style={s.img ? {} : { background: 'linear-gradient(135deg,#667eea,#764ba2)' }}
                  >
                    {s.img && <img src={s.img} alt="" />}
                    <span className="slide-num">#{i + 1}</span>
                  </div>
                  <div className="slide-info">
                    <div className="slide-title">{s.title}</div>
                    <div className="slide-sub">{s.sub}</div>
                    <div className="action-btns" style={{ marginTop: 8 }}>
                      <button className="btn btn-ghost btn-sm" onClick={function () { openEdit(s); }}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={function () { handleDelete(s.id); }}>Delete</button>
                    </div>
                  </div>
                </div>
              );
            })}
            {slides.length === 0 && (
              <div style={{ padding: 24, color: 'var(--muted)' }}>
                No slides yet - click "+ New Slide" to add your first one.
              </div>
            )}
          </div>
        )}
      </div>

      <div className="modal-overlay" id="slide-modal" style={{ display: showModal ? 'flex' : 'none' }}>
        <div className="lc-modal">
          <div className="modal-head">
            <h3>{form.editId ? 'Edit Slide' : 'New Slide'}</h3>
            <button className="modal-close" onClick={closeModal}>x</button>
          </div>
          <div className="form-grid">
            <div className="fg full">
              <label>Slide Title</label>
              <input
                type="text"
                placeholder="Headline text..."
                value={form.title}
                onChange={function (e) { updateField('title', e.target.value); }}
              />
            </div>
            <div className="fg full">
              <label>Subtitle</label>
              <input
                type="text"
                placeholder="Short description..."
                value={form.sub}
                onChange={function (e) { updateField('sub', e.target.value); }}
              />
            </div>
            <div className="fg full">
              <label>Image URL</label>
              <input
                type="text"
                placeholder="Paste a URL from your Media Library"
                value={form.img}
                onChange={function (e) { updateField('img', e.target.value); }}
              />
            </div>
            <div className="fg">
              <label>Button Text</label>
              <input
                type="text"
                placeholder="Read More"
                value={form.btnText}
                onChange={function (e) { updateField('btnText', e.target.value); }}
              />
            </div>
            <div className="fg">
              <label>Button Link</label>
              <input
                type="text"
                placeholder="/article/slug"
                value={form.btnLink}
                onChange={function (e) { updateField('btnLink', e.target.value); }}
              />
            </div>
          </div>
          <div className="form-foot">
            <button className="btn btn-primary" onClick={handleSave}>
              {form.editId ? 'Update Slide' : 'Add Slide'}
            </button>
            <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}