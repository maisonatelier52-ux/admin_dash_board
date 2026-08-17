'use client';

import { useState } from 'react';
import { useData } from '../../../../context/DataContext';
import { useToast } from '../../../../context/ToastContext';

const SIZE_OPTIONS = [
  '728x90 (Leaderboard)',
  '300x250 (Rectangle)',
  '160x600 (Skyscraper)',
  '320x50 (Mobile)'
];

const EMPTY_FORM = {
  editId: '',
  name: '',
  position: 'Header',
  size: SIZE_OPTIONS[1],
  code: '',
  startDate: '',
  endDate: ''
};

export default function AdsPage() {
  const { ads, addAd, updateAd, deleteAd } = useData();
  const { showToast } = useToast();

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const activeCount = ads.filter(function (a) { return a.status === 'Active'; }).length;
  const totalImpressions = '48.2K';
  const totalClicks = ads.reduce(function (sum, a) {
    return sum + parseInt(String(a.clicks).replace(/,/g, ''), 10);
  }, 0);

  function openNew() {
    setForm(EMPTY_FORM);
    setShowModal(true);
  }

  function openEdit(a) {
    setForm({
      editId: a.id,
      name: a.name,
      position: a.position,
      size: a.size,
      code: a.code || '',
      startDate: a.startDate || '',
      endDate: a.endDate || ''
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
      showToast('Enter an ad name.', 'error');
      return;
    }
    const payload = {
      name: name,
      position: form.position,
      size: form.size.split(' ')[0],
      code: form.code,
      startDate: form.startDate,
      endDate: form.endDate
    };
    if (form.editId) {
      updateAd(form.editId, payload);
      showToast('Ad updated!', 'info');
    } else {
      addAd(payload);
      showToast('Ad created!', 'success');
    }
    closeModal();
  }

  function handleDelete(id) {
    if (!confirm('Delete this ad?')) return;
    deleteAd(id);
    showToast('Deleted.', 'error');
  }

  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <h1>Ads Management</h1>
          <p>Manage advertisements across your site</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>+ New Ad</button>
      </div>

      <div className="stat-row" style={{ marginBottom: 18 }}>
        <div className="stat-card">
          <div className="stat-icon si-green"><i className="fa-solid fa-circle"></i></div>
          <div className="stat-info">
            <div className="label">Active Ads</div>
            <div className="value">{activeCount}</div>
            <div className="sub">Running now</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon si-blue"><i className="fa-solid fa-gear"></i></div>
          <div className="stat-info">
            <div className="label">Total Impressions</div>
            <div className="value">{totalImpressions}</div>
            <div className="sub">This month</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon si-orange"><i className="fa-solid fa-circle"></i></div>
          <div className="stat-info">
            <div className="label">Total Clicks</div>
            <div className="value">{totalClicks.toLocaleString()}</div>
            <div className="sub">3.8% CTR</div>
          </div>
        </div>
      </div>

      <div className="scard">
        <div className="scard-head"><h2>All Ads</h2></div>
        <div className="ads-grid" id="ads-grid">
          {ads.map(function (a) {
            return (
              <div className="ad-card" key={a.id}>
                <div className="ad-preview">
                  <span className="ad-label">{a.position}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{a.size}</span>
                </div>
                <div className="ad-info">
                  <div className="ad-name">{a.name}</div>
                  <div className="ad-meta"><span>{a.impressions} views</span><span>{a.clicks} clicks</span></div>
                </div>
                <div className="ad-foot">
                  <span className={'pill ' + (a.status === 'Active' ? 'pill-green' : 'pill-yellow')}>{a.status}</span>
                  <div className="action-btns">
                    <button className="btn-icon edit" onClick={function () { openEdit(a); }}>
                      <i className="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button className="btn-icon del" onClick={function () { handleDelete(a.id); }}>
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="modal-overlay" id="ad-modal" style={{ display: showModal ? 'flex' : 'none' }}>
        <div className="lc-modal">
          <div className="modal-head">
            <h3>{form.editId ? 'Edit Ad' : 'New Ad'}</h3>
            <button className="modal-close" onClick={closeModal}>x</button>
          </div>
          <div className="form-grid">
            <div className="fg full">
              <label>Ad Name</label>
              <input
                type="text"
                placeholder="e.g. Header Banner"
                value={form.name}
                onChange={function (e) { updateField('name', e.target.value); }}
              />
            </div>
            <div className="fg">
              <label>Position</label>
              <select value={form.position} onChange={function (e) { updateField('position', e.target.value); }}>
                <option>Header</option>
                <option>Sidebar</option>
                <option>In-Article</option>
                <option>Footer</option>
              </select>
            </div>
            <div className="fg">
              <label>Size</label>
              <select value={form.size} onChange={function (e) { updateField('size', e.target.value); }}>
                {SIZE_OPTIONS.map(function (s) {
                  return <option key={s}>{s}</option>;
                })}
              </select>
            </div>
            <div className="fg full">
              <label>Ad Code / Image URL</label>
              <textarea
                placeholder="Paste ad code or image URL..."
                value={form.code}
                onChange={function (e) { updateField('code', e.target.value); }}
              ></textarea>
            </div>
            <div className="fg">
              <label>Start Date</label>
              <input
                type="date"
                value={form.startDate}
                onChange={function (e) { updateField('startDate', e.target.value); }}
              />
            </div>
            <div className="fg">
              <label>End Date</label>
              <input
                type="date"
                value={form.endDate}
                onChange={function (e) { updateField('endDate', e.target.value); }}
              />
            </div>
          </div>
          <div className="form-foot">
            <button className="btn btn-primary" onClick={handleSave}>
              {form.editId ? 'Update Ad' : 'Create Ad'}
            </button>
            <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}