'use client';

import { useState } from 'react';
import { useData } from '../../../../context/DataContext';
import { useToast } from '../../../../context/ToastContext';

const BG_MAP = {
  'Twitter/X': '#000',
  'Facebook': '#1877f2',
  'Instagram': '#e1306c',
  'YouTube': '#ff0000',
  'TikTok': '#010101'
};

const EMPTY_FORM = { editId: '', platform: 'Twitter/X', handle: '', url: '' };

export default function SocialMediaPage() {
  const { socials, addSocial, updateSocial, deleteSocial } = useData();
  const { showToast } = useToast();

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  function openNew() {
    setForm(EMPTY_FORM);
    setShowModal(true);
  }

  function openEdit(s) {
    setForm({ editId: s.id, platform: s.platform, handle: s.handle, url: s.url || '' });
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
  }

  function updateField(field, value) {
    setForm(function (prev) { return Object.assign({}, prev, { [field]: value }); });
  }

  function handleSave() {
    const handle = form.handle.trim();
    if (!handle) {
      showToast('Enter a handle.', 'error');
      return;
    }
    if (form.editId) {
      updateSocial(form.editId, { platform: form.platform, handle: handle, url: form.url.trim() });
      showToast('Account updated!', 'info');
    } else {
      addSocial({ platform: form.platform, handle: handle, url: form.url.trim() });
      showToast('Account connected!', 'success');
    }
    closeModal();
  }

  function handleDelete(id) {
    if (!confirm('Disconnect this account?')) return;
    deleteSocial(id);
    showToast('Disconnected.', 'error');
  }

  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <h1>Social Media</h1>
          <p>Manage your connected social accounts</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>+ Connect Account</button>
      </div>

      <div className="scard">
        <div className="scard-head"><h2>Connected Accounts</h2></div>
        <div className="social-grid" id="social-grid">
          {socials.map(function (s) {
            return (
              <div className="social-card" key={s.id}>
                <div className="social-card-top">
                  <div
                    className="social-icon"
                    style={{ background: BG_MAP[s.platform] || '#64748b', color: '#fff', fontSize: '1.1rem', fontWeight: 900 }}
                  >
                    {s.emoji}
                  </div>
                  <div>
                    <div className="social-name">{s.platform}</div>
                    <div className="social-handle">{s.handle}</div>
                  </div>
                </div>
                <div className="social-stats">
                  <div className="social-stat"><div className="sv">{s.followers}</div><div className="sk">Followers</div></div>
                  <div className="social-stat"><div className="sv">{s.posts}</div><div className="sk">Posts</div></div>
                </div>
                <div className="social-actions">
                  <button className="btn btn-ghost btn-sm" style={{ flex: 1 }} onClick={function () { openEdit(s); }}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={function () { handleDelete(s.id); }}>Disconnect</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="modal-overlay" id="social-modal" style={{ display: showModal ? 'flex' : 'none' }}>
        <div className="lc-modal">
          <div className="modal-head">
            <h3>{form.editId ? 'Edit Social Account' : 'Connect Social Account'}</h3>
            <button className="modal-close" onClick={closeModal}>x</button>
          </div>
          <div className="form-grid">
            <div className="fg">
              <label>Platform</label>
              <select value={form.platform} onChange={function (e) { updateField('platform', e.target.value); }}>
                <option>Twitter/X</option>
                <option>Facebook</option>
                <option>Instagram</option>
                <option>YouTube</option>
                <option>TikTok</option>
              </select>
            </div>
            <div className="fg">
              <label>Handle / Username</label>
              <input
                type="text"
                placeholder="@yourhandle"
                value={form.handle}
                onChange={function (e) { updateField('handle', e.target.value); }}
              />
            </div>
            <div className="fg full">
              <label>Profile URL</label>
              <input
                type="text"
                placeholder="https://twitter.com/..."
                value={form.url}
                onChange={function (e) { updateField('url', e.target.value); }}
              />
            </div>
          </div>
          <div className="form-foot">
            <button className="btn btn-primary" onClick={handleSave}>
              {form.editId ? 'Update' : 'Connect'}
            </button>
            <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}