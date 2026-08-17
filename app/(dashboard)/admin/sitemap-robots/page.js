'use client';

import { useState } from 'react';
import { useData } from '../../../../context/DataContext';
import { useToast } from '../../../../context/ToastContext';

export default function SitemapRobotsPage() {
  const {
    sitemapSettings,
    updateSitemapField,
    addToSitemapList,
    updateSitemapListItem,
    deleteSitemapListItem
  } = useData();
  const { showToast } = useToast();

  const [newDisallow, setNewDisallow] = useState('');
  const [newExcluded, setNewExcluded] = useState('');
  const [newExtraUrl, setNewExtraUrl] = useState('');

  function handleAdd(listField, value, setter) {
    const v = value.trim();
    if (!v) return;
    addToSitemapList(listField, v);
    setter('');
  }

  function handleSave() {
    showToast('Sitemap & robots settings saved!', 'success');
  }

  return (
    <div className="page active">
      <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: 4, maxWidth: 720 }}>
        Published articles, categories, authors, and pages are added to <code>/sitemap.xml</code> automatically.
        Use this page for exclusions, extra URLs, and robots rules.
      </p>
      <div style={{ display: 'flex', gap: 16, marginBottom: 18 }}>
        <a href="/sitemap.xml" target="_blank" rel="noreferrer" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
          View sitemap.xml <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: '0.68rem' }}></i>
        </a>
        <a href="/robots.txt" target="_blank" rel="noreferrer" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
          View robots.txt <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: '0.68rem' }}></i>
        </a>
      </div>

      <div className="scard" style={{ marginBottom: 16 }}>
        <div className="scard-head" style={{ borderBottom: 'none', paddingBottom: 0 }}>
          <h2><i className="fa-regular fa-file-lines" style={{ marginRight: 8 }}></i>robots.txt</h2>
        </div>
        <div style={{ padding: '0 20px 20px' }}>
          <div style={{ display: 'flex', gap: 20, margin: '10px 0 18px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: '0.85rem' }}>
              <input
                type="radio"
                checked={sitemapSettings.robotsMode === 'auto'}
                onChange={function () { updateSitemapField('robotsMode', 'auto'); }}
              />
              Auto-generated
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: '0.85rem' }}>
              <input
                type="radio"
                checked={sitemapSettings.robotsMode === 'custom'}
                onChange={function () { updateSitemapField('robotsMode', 'custom'); }}
              />
              Fully custom
            </label>
          </div>

          {sitemapSettings.robotsMode === 'auto' ? (
            <>
              <label style={{ fontWeight: 700, fontSize: '0.85rem', display: 'block', marginBottom: 8 }}>Disallowed paths</label>
              {sitemapSettings.disallowedPaths.map(function (p, i) {
                return (
                  <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                    <input
                      type="text"
                      className="text-input"
                      style={{ flex: 1 }}
                      value={p}
                      onChange={function (e) { updateSitemapListItem('disallowedPaths', i, e.target.value); }}
                    />
                    <button className="btn-icon del" onClick={function () { deleteSitemapListItem('disallowedPaths', i); }}>
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                );
              })}
              <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                <input
                  type="text"
                  className="text-input"
                  placeholder="/path"
                  style={{ flex: 1 }}
                  value={newDisallow}
                  onChange={function (e) { setNewDisallow(e.target.value); }}
                  onKeyDown={function (e) { if (e.key === 'Enter') handleAdd('disallowedPaths', newDisallow, setNewDisallow); }}
                />
              </div>
              <button
                className="btn btn-ghost btn-sm"
                style={{ marginTop: 8 }}
                onClick={function () { handleAdd('disallowedPaths', newDisallow, setNewDisallow); }}
              >
                <i className="fa-solid fa-plus"></i> Add
              </button>
            </>
          ) : (
            <div className="fg full" style={{ padding: 0 }}>
              <label>Custom robots.txt content</label>
              <textarea
                style={{ minHeight: 140, fontFamily: 'monospace' }}
                value={sitemapSettings.customRobotsText}
                onChange={function (e) { updateSitemapField('customRobotsText', e.target.value); }}
              ></textarea>
            </div>
          )}
        </div>
      </div>

      <div className="scard" style={{ marginBottom: 16 }}>
        <div className="scard-head" style={{ borderBottom: 'none', paddingBottom: 0 }}>
          <h2>Excluded from sitemap</h2>
        </div>
        <div style={{ padding: '0 20px 20px' }}>
          <p style={{ color: 'var(--muted)', fontSize: '0.8rem', margin: '4px 0 14px' }}>
            Hide specific URLs (by path) from the generated sitemap.
          </p>
          {sitemapSettings.excludedPaths.map(function (p, i) {
            return (
              <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <input
                  type="text"
                  className="text-input"
                  style={{ flex: 1 }}
                  value={p}
                  onChange={function (e) { updateSitemapListItem('excludedPaths', i, e.target.value); }}
                />
                <button className="btn-icon del" onClick={function () { deleteSitemapListItem('excludedPaths', i); }}>
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            );
          })}
          <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
            <input
              type="text"
              className="text-input"
              placeholder="/some/path"
              style={{ flex: 1 }}
              value={newExcluded}
              onChange={function (e) { setNewExcluded(e.target.value); }}
              onKeyDown={function (e) { if (e.key === 'Enter') handleAdd('excludedPaths', newExcluded, setNewExcluded); }}
            />
          </div>
          <button
            className="btn btn-ghost btn-sm"
            onClick={function () { handleAdd('excludedPaths', newExcluded, setNewExcluded); }}
          >
            <i className="fa-solid fa-plus"></i> Add
          </button>
        </div>
      </div>

      <div className="scard" style={{ marginBottom: 90 }}>
        <div className="scard-head" style={{ borderBottom: 'none', paddingBottom: 0 }}>
          <h2>Extra sitemap URLs</h2>
        </div>
        <div style={{ padding: '0 20px 20px' }}>
          <p style={{ color: 'var(--muted)', fontSize: '0.8rem', margin: '4px 0 14px' }}>
            Add URLs the generator wouldn't otherwise know about.
          </p>
          {sitemapSettings.extraUrls.map(function (u, i) {
            return (
              <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <input
                  type="text"
                  className="text-input"
                  style={{ flex: 1 }}
                  value={u}
                  onChange={function (e) { updateSitemapListItem('extraUrls', i, e.target.value); }}
                />
                <button className="btn-icon del" onClick={function () { deleteSitemapListItem('extraUrls', i); }}>
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            );
          })}
          <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
            <input
              type="text"
              className="text-input"
              placeholder="https://yoursite.com/custom-page"
              style={{ flex: 1 }}
              value={newExtraUrl}
              onChange={function (e) { setNewExtraUrl(e.target.value); }}
              onKeyDown={function (e) { if (e.key === 'Enter') handleAdd('extraUrls', newExtraUrl, setNewExtraUrl); }}
            />
          </div>
          <button
            className="btn btn-ghost btn-sm"
            onClick={function () { handleAdd('extraUrls', newExtraUrl, setNewExtraUrl); }}
          >
            <i className="fa-solid fa-plus"></i> Add URL
          </button>
        </div>
      </div>

      <button
        className="btn btn-primary"
        style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 50 }}
        onClick={handleSave}
      >
        <i className="fa-solid fa-floppy-disk"></i> Save
      </button>
    </div>
  );
}