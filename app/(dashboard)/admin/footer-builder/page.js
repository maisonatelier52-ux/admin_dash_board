'use client';

import { useState, useEffect } from 'react';
import '../../../../styles/footer-builder.css';
import { footerApi } from '../../../../apis/adminApi';

const TABS = [
  { id: 'layout', label: 'Layout', icon: 'fa-table-cells-large' },
  { id: 'columns', label: 'Columns', icon: 'fa-table-columns' },
  { id: 'bottombar', label: 'Bottom Bar', icon: 'fa-window-minimize' },
  { id: 'branding', label: 'Branding', icon: 'fa-icons' },
  { id: 'style', label: 'Style', icon: 'fa-palette' },
  { id: 'social', label: 'Social', icon: 'fa-link' },
  { id: 'font', label: 'Font', icon: 'fa-font' },
  { id: 'newsletter', label: 'Newsletter', icon: 'fa-envelope' },
  { id: 'advanced', label: 'Advanced', icon: 'fa-bolt' }
];

const LAYOUT_OPTIONS = ['Classic', 'Minimal', 'Columns', 'Compact', 'Dark', 'Light'];

// Mirrors LAYOUT_MODE_CLASS from the original script.js
const LAYOUT_MODE_CLASS = {
  Classic: '',
  Minimal: 'minimal-mode',
  Columns: '',
  Compact: 'compact-mode',
  Dark: '',
  Light: ''
};

const SOCIAL_ICONS = {
  facebook: 'fa-brands fa-facebook',
  twitter: 'fa-brands fa-x-twitter',
  instagram: 'fa-brands fa-instagram',
  youtube: 'fa-brands fa-youtube',
  linkedin: 'fa-brands fa-linkedin',
  tiktok: 'fa-brands fa-tiktok'
};

const FONT_OPTIONS = [
  { value: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif", label: 'System Default' },
  { value: 'Georgia,serif', label: 'Georgia (Serif)' },
  { value: "'Times New Roman',serif", label: 'Times New Roman (Serif)' },
  { value: 'Verdana,sans-serif', label: 'Verdana (Sans)' }
];
const FONT_SIZES = { small: '12.5px', medium: '13.5px', large: '15.5px' };
const PADDING_MAP = { compact: '16px 22px 10px', normal: '26px 22px 16px', spacious: '40px 22px 22px' };

const LOGO_FONT_OPTIONS = [
  { value: "'Old English Text MT','UnifrakturMaguntia',serif", label: 'Old English (Masthead)' },
  { value: "Inter,-apple-system,sans-serif", label: 'Inter' },
  { value: "'Playfair Display',serif", label: 'Playfair Display' },
  { value: "Georgia,serif", label: 'Georgia (Serif)' },
  { value: "'Times New Roman',Times,serif", label: 'Times New Roman' }
];

const DEFAULT_STATE = {
  layout: 'Classic',
  background: 'dark',
  columns: [
    { title: 'About', links: ['Lorem ipsum dolor sit.', 'Consectetur.'] },
    { title: 'Quick Links', links: ['Link one', 'Link two', 'Link three'] },
    { title: 'Contact', links: ['email@example.com', '+1 234 5678'] }
  ],
  style: {
    showCopyright: true,
    divider: true,
    siteTitle: 'The Capitalism Blog',
    copyrightText: '\u00a9 2026 The Capitalism Blog. All rights reserved.',
    textColor: '#e4e4f0',
    headingColor: '#ffffff'
  },
  social: {
    show: true,
    links: [
      { platform: 'facebook', url: 'https://facebook.com/yoursite' },
      { platform: 'twitter', url: 'https://twitter.com/yoursite' },
      { platform: 'instagram', url: 'https://instagram.com/yoursite' }
    ]
  },
  font: {
    family: FONT_OPTIONS[0].value,
    label: FONT_OPTIONS[0].label,
    size: 'medium'
  },
  bottomBar: {
    showMenu: true,
    links: [
      { label: 'Privacy Policy', url: '/privacy-policy' },
      { label: 'Terms of Service', url: '/terms-of-use' }
    ]
  },
  branding: {
    logoType: 'Text Logo',
    siteTitle: 'The Capitalism Blog',
    tagline: '',
    metaLine: '',
    font: LOGO_FONT_OPTIONS[0].value,
    fontLabel: LOGO_FONT_OPTIONS[0].label,
    taglineFont: LOGO_FONT_OPTIONS[1].value,
    taglineFontLabel: LOGO_FONT_OPTIONS[1].label,
    size: 26,
    color: '#ffffff'
  },
  depth: { paddingTop: 40, paddingBottom: 22, columnGap: 40 },
  newsletter: {
    enabled: false,
    title: 'Subscribe to our newsletter',
    placeholder: 'Enter your email address',
    buttonText: 'Subscribe',
    successMessage: 'Thank you for subscribing!'
  },
  advanced: { padding: 'normal', backToTop: false }
};

function colCountClass(n) {
  if (n <= 1) return 'n1';
  if (n === 2) return 'n2';
  if (n === 3) return 'n3';
  return 'n4';
}

function LayoutPreviewBox({ id }) {
  if (id === 'Classic') {
    return (
      <div className="preview-box">
        <div className="row-mini">
          <div className="bar" style={{ width: '55%' }}></div>
          <div className="bar dot"></div>
          <div className="bar dot"></div>
        </div>
        <div className="row-mini">
          <div className="bar thin" style={{ width: '22%' }}></div>
          <div className="bar thin" style={{ width: '22%' }}></div>
          <div className="bar thin" style={{ width: '22%' }}></div>
        </div>
      </div>
    );
  }
  if (id === 'Minimal') {
    return (
      <div className="preview-box dark-box">
        <div className="bar white" style={{ width: '60%' }}></div>
        <div className="row-mini">
          <div className="bar white thin" style={{ width: '18%' }}></div>
          <div className="bar white thin" style={{ width: '18%' }}></div>
        </div>
      </div>
    );
  }
  if (id === 'Columns') {
    return (
      <div className="preview-box">
        <div className="row-mini">
          <div className="bar" style={{ width: '16%' }}></div>
          <div className="bar" style={{ width: '16%' }}></div>
          <div className="bar" style={{ width: '16%' }}></div>
          <div className="bar" style={{ width: '16%' }}></div>
        </div>
        <div className="row-mini center">
          <div className="bar dot"></div>
          <div className="bar dot"></div>
        </div>
      </div>
    );
  }
  if (id === 'Compact') {
    return (
      <div className="preview-box">
        <div className="row-mini">
          <div className="bar" style={{ width: '45%' }}></div>
          <div className="bar dot" style={{ marginLeft: 'auto' }}></div>
        </div>
      </div>
    );
  }
  if (id === 'Dark') {
    return (
      <div className="preview-box dark-box">
        <div className="bar muted-dark" style={{ width: '50%' }}></div>
        <div className="row-mini center">
          <div className="bar dot"></div>
          <div className="bar dot"></div>
          <div className="bar dot"></div>
        </div>
      </div>
    );
  }
  // Light
  return (
    <div className="preview-box light-box">
      <div className="bar" style={{ width: '45%', background: '#b7b9d2' }}></div>
      <div className="row-mini center">
        <div className="bar dot" style={{ background: '#b7b9d2' }}></div>
        <div className="bar dot" style={{ background: '#b7b9d2' }}></div>
      </div>
    </div>
  );
}

export default function FooterBuilderPage() {
  const [state, setState] = useState(DEFAULT_STATE);
  const [activeTab, setActiveTab] = useState('layout');
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [previewDevice, setPreviewDevice] = useState('desktop');

  useEffect(function () {
    let cancelled = false;
    footerApi.get()
      .then(function (res) {
        if (cancelled) return;
        const data = res && res.data;
        if (data && Object.keys(data).length > 0) {
          setState(Object.assign({}, DEFAULT_STATE, data));
        }
      })
      .catch(function (err) {
        if (!cancelled) setError(err.message || 'Failed to load footer settings.');
      })
      .finally(function () {
        if (!cancelled) setLoading(false);
      });
    return function () { cancelled = true; };
  }, []);

  // Generic patch helper for object-shaped sections (style, social, font, advanced)
  function patch(section, updates) {
    setState(function (prev) {
      return Object.assign({}, prev, { [section]: Object.assign({}, prev[section], updates) });
    });
  }

  function setLayout(id) {
    setState(function (prev) { return Object.assign({}, prev, { layout: id }); });
  }

  function setBackground(val) {
    setState(function (prev) { return Object.assign({}, prev, { background: val }); });
  }

  // ---- Columns helpers (array of {title, links[]}) ----
  function updateColumnTitle(ci, value) {
    setState(function (prev) {
      const columns = prev.columns.map(function (c, i) {
        return i === ci ? Object.assign({}, c, { title: value }) : c;
      });
      return Object.assign({}, prev, { columns: columns });
    });
  }

  function deleteColumn(ci) {
    setState(function (prev) {
      const columns = prev.columns.slice();
      columns.splice(ci, 1);
      return Object.assign({}, prev, { columns: columns });
    });
  }

  function addColumn() {
    setState(function (prev) {
      return Object.assign({}, prev, { columns: [...prev.columns, { title: 'New Column', links: ['New link'] }] });
    });
  }

  function updateColumnLink(ci, li, value) {
    setState(function (prev) {
      const columns = prev.columns.map(function (c, i) {
        if (i !== ci) return c;
        const links = c.links.slice();
        links[li] = value;
        return Object.assign({}, c, { links: links });
      });
      return Object.assign({}, prev, { columns: columns });
    });
  }

  function deleteColumnLink(ci, li) {
    setState(function (prev) {
      const columns = prev.columns.map(function (c, i) {
        if (i !== ci) return c;
        const links = c.links.slice();
        links.splice(li, 1);
        return Object.assign({}, c, { links: links });
      });
      return Object.assign({}, prev, { columns: columns });
    });
  }

  function addColumnLink(ci) {
    setState(function (prev) {
      const columns = prev.columns.map(function (c, i) {
        return i === ci ? Object.assign({}, c, { links: [...c.links, 'New link'] }) : c;
      });
      return Object.assign({}, prev, { columns: columns });
    });
  }

  // ---- Bottom Bar link helpers (array of {label, url}) ----
  function updateBottomBarLink(i, patchObj) {
    setState(function (prev) {
      const links = prev.bottomBar.links.map(function (l, idx) {
        return idx === i ? Object.assign({}, l, patchObj) : l;
      });
      return Object.assign({}, prev, { bottomBar: Object.assign({}, prev.bottomBar, { links: links }) });
    });
  }

  function addBottomBarLink() {
    setState(function (prev) {
      const links = [...prev.bottomBar.links, { label: 'New Link', url: '/' }];
      return Object.assign({}, prev, { bottomBar: Object.assign({}, prev.bottomBar, { links: links }) });
    });
  }

  function removeBottomBarLink(i) {
    setState(function (prev) {
      const links = prev.bottomBar.links.slice();
      links.splice(i, 1);
      return Object.assign({}, prev, { bottomBar: Object.assign({}, prev.bottomBar, { links: links }) });
    });
  }

  // ---- Social helpers (array of {platform, url}) ----
  function updateSocialPlatform(i, value) {
    setState(function (prev) {
      const links = prev.social.links.map(function (l, idx) {
        return idx === i ? Object.assign({}, l, { platform: value }) : l;
      });
      return Object.assign({}, prev, { social: Object.assign({}, prev.social, { links: links }) });
    });
  }

  function updateSocialUrl(i, value) {
    setState(function (prev) {
      const links = prev.social.links.map(function (l, idx) {
        return idx === i ? Object.assign({}, l, { url: value }) : l;
      });
      return Object.assign({}, prev, { social: Object.assign({}, prev.social, { links: links }) });
    });
  }

  function deleteSocialLink(i) {
    setState(function (prev) {
      const links = prev.social.links.slice();
      links.splice(i, 1);
      return Object.assign({}, prev, { social: Object.assign({}, prev.social, { links: links }) });
    });
  }

  function addSocialLink() {
    setState(function (prev) {
      return Object.assign({}, prev, {
        social: Object.assign({}, prev.social, { links: [...prev.social.links, { platform: 'facebook', url: '' }] })
      });
    });
  }

  function handleSaveClick() {
    setSaving(true);
    setError('');
    footerApi.save(state)
      .then(function () {
        setSaved(true);
        setTimeout(function () { setSaved(false); }, 1400);
      })
      .catch(function (err) {
        setError(err.message || 'Failed to save footer settings.');
      })
      .finally(function () {
        setSaving(false);
      });
  }

  function handleReset() {
    setState(DEFAULT_STATE);
    setActiveTab('layout');
  }

  // ---- Derived preview values (was renderPreview() in vanilla JS) ----
  let previewBg = state.background;
  if (state.layout === 'Dark') previewBg = 'dark';
  if (state.layout === 'Light') previewBg = 'light';
  const modeClass = LAYOUT_MODE_CLASS[state.layout];

  if (loading) {
    return (
      <div className="ftr-builder">
        <div className="page-head">
          <div>
            <h1>Footer Builder</h1>
            <p>Loading your saved footer settings…</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ftr-builder">
      <div className="page-head">
        <div>
          <h1>Footer Builder</h1>
          <p>Design and customize your website footer. Changes saved here will reflect live.</p>
          {error && <p style={{ color: '#dc2626', marginTop: 4 }}>{error}</p>}
        </div>
        <div className="head-actions">
          <button className="btn btn-outline" onClick={handleReset}>
            <i className="fa-solid fa-rotate-left"></i>Reset to Default
          </button>
          <button className="btn btn-primary" onClick={handleSaveClick} disabled={saving}>
            <i className={'fa-solid ' + (saved ? 'fa-check' : 'fa-floppy-disk')}></i>
            {saving ? 'Saving…' : saved ? 'Saved!' : 'Save Footer'}
          </button>
        </div>
      </div>

      <div className="content">
        <div className="builder-card">
          <div className="tabs">
            {TABS.map(function (t) {
              return (
                <div
                  key={t.id}
                  className={'tab ' + (activeTab === t.id ? 'active' : '')}
                  onClick={function () { setActiveTab(t.id); }}
                >
                  <i className={'fa-solid ' + t.icon}></i>{t.label}
                </div>
              );
            })}
          </div>

          {activeTab === 'layout' && (
            <div className="tab-panel active">
              <h3>Footer Layout</h3>
              <p className="hint">Choose a footer layout structure.</p>
              <div className="layout-grid">
                {LAYOUT_OPTIONS.map(function (id) {
                  return (
                    <div
                      key={id}
                      className={'layout-option ' + (state.layout === id ? 'selected' : '')}
                      onClick={function () { setLayout(id); }}
                    >
                      <LayoutPreviewBox id={id} />
                      <label className="radio-label"><span className="radio-dot"></span>{id}</label>
                    </div>
                  );
                })}
              </div>
              <div className="field-block">
                <label>Footer background</label>
                <select
                  className="select-input"
                  value={state.background}
                  onChange={function (e) { setBackground(e.target.value); }}
                >
                  <option value="dark">Dark</option>
                  <option value="light">Light</option>
                  <option value="brand">Brand Color</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'columns' && (
            <div className="tab-panel active">
              <h3>Footer Columns</h3>
              <p className="hint">Add, rename, and manage the link columns shown in your footer.</p>
              {state.columns.map(function (col, ci) {
                return (
                  <div className="column-block" key={ci}>
                    <div className="column-block-head">
                      <input
                        type="text"
                        className="col-title"
                        value={col.title}
                        onChange={function (e) { updateColumnTitle(ci, e.target.value); }}
                      />
                      <button className="col-del-btn" title="Delete column" onClick={function () { deleteColumn(ci); }}>
                        <i className="fa-solid fa-trash-can"></i>
                      </button>
                    </div>
                    <div className="links-list">
                      {col.links.map(function (link, li) {
                        return (
                          <div className="link-row" key={li}>
                            <i className="fa-solid fa-grip-vertical grip"></i>
                            <input
                              type="text"
                              value={link}
                              onChange={function (e) { updateColumnLink(ci, li, e.target.value); }}
                            />
                            <button className="link-del-btn" onClick={function () { deleteColumnLink(ci, li); }}>
                              <i className="fa-solid fa-xmark"></i>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                    <button className="add-link-btn" onClick={function () { addColumnLink(ci); }}>
                      <i className="fa-solid fa-plus"></i> Add link
                    </button>
                  </div>
                );
              })}
              <button className="btn btn-outline btn-sm" onClick={addColumn}>
                <i className="fa-solid fa-plus"></i>Add column
              </button>
            </div>
          )}

          {activeTab === 'bottombar' && (
            <div className="tab-panel active">
              <h3>Bottom Bar</h3>
              <p className="hint">Manage the copyright row and footer menu links shown at the very bottom.</p>
              <div className="field-row">
                <label><i className="fa-solid fa-bars"></i>Show footer menu</label>
                <div
                  className={'toggle ' + (state.bottomBar.showMenu ? 'on' : '')}
                  onClick={function () { patch('bottomBar', { showMenu: !state.bottomBar.showMenu }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>

              {state.bottomBar.showMenu && (
                <div style={{ marginTop: 16 }}>
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 13 }}>Footer Menu Links</label>
                  {state.bottomBar.links.map(function (l, i) {
                    return (
                      <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                        <input
                          type="text"
                          className="text-input"
                          style={{ flex: 1 }}
                          placeholder="Label"
                          value={l.label}
                          onChange={function (e) { updateBottomBarLink(i, { label: e.target.value }); }}
                        />
                        <input
                          type="text"
                          className="text-input"
                          style={{ flex: 1 }}
                          placeholder="/url"
                          value={l.url}
                          onChange={function (e) { updateBottomBarLink(i, { url: e.target.value }); }}
                        />
                        <button className="btn-icon" onClick={function () { removeBottomBarLink(i); }}>
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    );
                  })}
                  <button className="btn btn-outline btn-sm" onClick={addBottomBarLink}>
                    <i className="fa-solid fa-plus"></i> Add Link
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'branding' && (
            <div className="tab-panel active">
              <h3>Footer Branding</h3>
              <p className="hint">Logo, tagline and typography for the footer.</p>

              <div className="field-block">
                <label>Logo Type</label>
                <select
                  className="text-input"
                  value={state.branding.logoType}
                  onChange={function (e) { patch('branding', { logoType: e.target.value }); }}
                >
                  <option>Text Logo</option>
                  <option>Image Logo</option>
                </select>
              </div>

              <div className="field-block">
                <label>Site Logo / Title</label>
                <input
                  type="text"
                  className="text-input"
                  value={state.branding.siteTitle}
                  onChange={function (e) { patch('branding', { siteTitle: e.target.value }); }}
                />
              </div>

              <div className="field-block">
                <label>Tagline</label>
                <input
                  type="text"
                  className="text-input"
                  value={state.branding.tagline}
                  onChange={function (e) { patch('branding', { tagline: e.target.value }); }}
                />
              </div>

              <div className="field-block">
                <label>Meta Line</label>
                <input
                  type="text"
                  className="text-input"
                  value={state.branding.metaLine}
                  onChange={function (e) { patch('branding', { metaLine: e.target.value }); }}
                />
              </div>

              <div className="field-block">
                <label>Logo Font Family</label>
                <div className="font-option-list">
                  {LOGO_FONT_OPTIONS.map(function (f) {
                    return (
                      <div
                        key={f.value}
                        className={'font-option ' + (state.branding.font === f.value ? 'active' : '')}
                        style={{ fontFamily: f.value }}
                        onClick={function () { patch('branding', { font: f.value, fontLabel: f.label }); }}
                      >
                        <span className="font-option-label">{f.label}</span>
                        <span className="font-option-sample" style={{ fontFamily: f.value }}>{state.branding.siteTitle || 'YourSite'}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="field-row-2">
                <div className="field-block">
                  <label>Logo Size: {state.branding.size}px</label>
                  <input
                    type="range"
                    min="14"
                    max="48"
                    value={state.branding.size}
                    onChange={function (e) { patch('branding', { size: parseInt(e.target.value, 10) }); }}
                  />
                </div>
                <div className="field-block">
                  <label>Logo Color</label>
                  <div className="color-input">
                    <input
                      type="color"
                      value={state.branding.color}
                      onChange={function (e) { patch('branding', { color: e.target.value }); }}
                    />
                    <input
                      type="text"
                      value={state.branding.color}
                      onChange={function (e) { patch('branding', { color: e.target.value }); }}
                    />
                  </div>
                </div>
              </div>

              <div className="field-block">
                <label>Tagline Font Family</label>
                <select
                  className="text-input"
                  value={state.branding.taglineFont}
                  onChange={function (e) {
                    const opt = LOGO_FONT_OPTIONS.find(function (f) { return f.value === e.target.value; });
                    patch('branding', { taglineFont: e.target.value, taglineFontLabel: opt ? opt.label : '' });
                  }}
                >
                  {LOGO_FONT_OPTIONS.map(function (f) {
                    return <option key={f.value} value={f.value}>{f.label}</option>;
                  })}
                </select>
              </div>
            </div>
          )}

          {activeTab === 'style' && (
            <div className="tab-panel active">
              <h3>Footer Style</h3>
              <p className="hint">Control the overall appearance of your footer.</p>
              <div className="field-row">
                <label><i className="fa-solid fa-copyright"></i>Show copyright</label>
                <div
                  className={'toggle ' + (state.style.showCopyright ? 'on' : '')}
                  onClick={function () { patch('style', { showCopyright: !state.style.showCopyright }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-grip-lines"></i>Divider line</label>
                <div
                  className={'toggle ' + (state.style.divider ? 'on' : '')}
                  onClick={function () { patch('style', { divider: !state.style.divider }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-block" style={{ marginTop: 18 }}>
                <label>Site title (shown in footer brand line)</label>
                <input
                  type="text"
                  className="text-input"
                  value={state.style.siteTitle}
                  onChange={function (e) { patch('style', { siteTitle: e.target.value }); }}
                />
              </div>
              <div className="field-block" style={{ marginTop: 18 }}>
                <label>Copyright text</label>
                <input
                  type="text"
                  className="text-input"
                  value={state.style.copyrightText}
                  onChange={function (e) { patch('style', { copyrightText: e.target.value }); }}
                />
              </div>
              <div className="field-block">
                <label>Colors</label>
                <div className="color-fields">
                  <div className="color-field">
                    <label>Text color</label>
                    <div className="color-input">
                      <input
                        type="color"
                        className="color-swatch"
                        value={state.style.textColor}
                        onChange={function (e) { patch('style', { textColor: e.target.value }); }}
                      />
                      <input
                        type="text"
                        value={state.style.textColor}
                        onChange={function (e) { patch('style', { textColor: e.target.value }); }}
                      />
                    </div>
                  </div>
                  <div className="color-field">
                    <label>Heading color</label>
                    <div className="color-input">
                      <input
                        type="color"
                        className="color-swatch"
                        value={state.style.headingColor}
                        onChange={function (e) { patch('style', { headingColor: e.target.value }); }}
                      />
                      <input
                        type="text"
                        value={state.style.headingColor}
                        onChange={function (e) { patch('style', { headingColor: e.target.value }); }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'social' && (
            <div className="tab-panel active">
              <h3>Social Icons</h3>
              <p className="hint">Show social links in your footer and manage which platforms appear.</p>
              <div className="field-row" style={{ marginBottom: 20 }}>
                <label><i className="fa-solid fa-share-nodes"></i>Show social icons</label>
                <div
                  className={'toggle ' + (state.social.show ? 'on' : '')}
                  onClick={function () { patch('social', { show: !state.social.show }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
              {state.social.links.map(function (link, i) {
                return (
                  <div className="social-row" key={i}>
                    <select
                      value={link.platform}
                      onChange={function (e) { updateSocialPlatform(i, e.target.value); }}
                    >
                      {Object.keys(SOCIAL_ICONS).map(function (p) {
                        return <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>;
                      })}
                    </select>
                    <input
                      type="text"
                      value={link.url}
                      placeholder="https://..."
                      onChange={function (e) { updateSocialUrl(i, e.target.value); }}
                    />
                    <button className="del-btn" onClick={function () { deleteSocialLink(i); }}>
                      <i className="fa-solid fa-trash-can"></i>
                    </button>
                  </div>
                );
              })}
              <button className="btn btn-outline btn-sm" onClick={addSocialLink}>
                <i className="fa-solid fa-plus"></i>Add social link
              </button>
            </div>
          )}

          {activeTab === 'font' && (
            <div className="tab-panel active">
              <h3>Footer Font</h3>
              <p className="hint">Set the typeface and size used for footer headings.</p>
              <div className="font-sample">
                <div className="Aa" style={{ fontFamily: state.font.family }}>Aa</div>
                <div className="sample-name">{state.font.label}</div>
              </div>
              <div className="field-block">
                <label>Typeface</label>
                <select
                  className="select-input"
                  value={state.font.family}
                  onChange={function (e) {
                    const opt = FONT_OPTIONS.find(function (f) { return f.value === e.target.value; });
                    patch('font', { family: e.target.value, label: opt ? opt.label : '' });
                  }}
                >
                  {FONT_OPTIONS.map(function (f) {
                    return <option key={f.value} value={f.value}>{f.label}</option>;
                  })}
                </select>
              </div>
              <div className="field-block">
                <label>Heading size</label>
                <div className="size-group">
                  {['small', 'medium', 'large'].map(function (sz) {
                    return (
                      <div
                        key={sz}
                        className={'size-btn ' + (state.font.size === sz ? 'active' : '')}
                        onClick={function () { patch('font', { size: sz }); }}
                      >
                        {sz.charAt(0).toUpperCase() + sz.slice(1)}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'newsletter' && (
            <div className="tab-panel active">
              <h3>Newsletter Block</h3>
              <p className="hint">Optional module shown above the bottom bar. Shows an email signup inside the footer.</p>
              <div className="field-row">
                <label><i className="fa-solid fa-envelope"></i>Enable Newsletter Block</label>
                <div
                  className={'toggle ' + (state.newsletter.enabled ? 'on' : '')}
                  onClick={function () { patch('newsletter', { enabled: !state.newsletter.enabled }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>

              {state.newsletter.enabled && (
                <>
                  <div className="field-block" style={{ marginTop: 16 }}>
                    <label>Title</label>
                    <input
                      type="text"
                      className="text-input"
                      value={state.newsletter.title}
                      onChange={function (e) { patch('newsletter', { title: e.target.value }); }}
                    />
                  </div>
                  <div className="field-row-2">
                    <div className="field-block">
                      <label>Placeholder Text</label>
                      <input
                        type="text"
                        className="text-input"
                        value={state.newsletter.placeholder}
                        onChange={function (e) { patch('newsletter', { placeholder: e.target.value }); }}
                      />
                    </div>
                    <div className="field-block">
                      <label>Button Text</label>
                      <input
                        type="text"
                        className="text-input"
                        value={state.newsletter.buttonText}
                        onChange={function (e) { patch('newsletter', { buttonText: e.target.value }); }}
                      />
                    </div>
                  </div>
                  <div className="field-block">
                    <label>Success Message</label>
                    <input
                      type="text"
                      className="text-input"
                      value={state.newsletter.successMessage}
                      onChange={function (e) { patch('newsletter', { successMessage: e.target.value }); }}
                    />
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === 'advanced' && (
            <div className="tab-panel active">
              <h3>Advanced Settings</h3>
              <p className="hint">Fine-tune spacing and behavior.</p>
              <div className="field-block">
                <label>Top padding</label>
                <div className="size-group">
                  {['compact', 'normal', 'spacious'].map(function (pad) {
                    return (
                      <div
                        key={pad}
                        className={'size-btn ' + (state.advanced.padding === pad ? 'active' : '')}
                        onClick={function () { patch('advanced', { padding: pad }); }}
                      >
                        {pad.charAt(0).toUpperCase() + pad.slice(1)}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="field-row" style={{ marginTop: 18 }}>
                <label><i className="fa-solid fa-arrow-up"></i>Show "Back to top" button</label>
                <div
                  className={'toggle ' + (state.advanced.backToTop ? 'on' : '')}
                  onClick={function () { patch('advanced', { backToTop: !state.advanced.backToTop }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="builder-sidebar">
          <div className="side-card">
            <div className="side-head">
              <h4>Quick Controls</h4>
            </div>
            <div className="field-row">
              <label>Show copyright</label>
              <div
                className={'toggle ' + (state.style.showCopyright ? 'on' : '')}
                onClick={function () { patch('style', { showCopyright: !state.style.showCopyright }); }}
              >
                <div className="knob"></div>
              </div>
            </div>
            <div className="field-row">
              <label>Divider line</label>
              <div
                className={'toggle ' + (state.style.divider ? 'on' : '')}
                onClick={function () { patch('style', { divider: !state.style.divider }); }}
              >
                <div className="knob"></div>
              </div>
            </div>
            <div className="field-row" style={{ marginBottom: 20 }}>
              <label>Social icons</label>
              <div
                className={'toggle ' + (state.social.show ? 'on' : '')}
                onClick={function () { patch('social', { show: !state.social.show }); }}
              >
                <div className="knob"></div>
              </div>
            </div>
            <div className="field-block" style={{ marginBottom: 0 }}>
              <label>Background</label>
              <select
                className="select-input"
                style={{ maxWidth: '100%' }}
                value={state.background}
                onChange={function (e) { setBackground(e.target.value); }}
              >
                <option value="dark">Dark</option>
                <option value="light">Light</option>
                <option value="brand">Brand Color</option>
              </select>
            </div>
          </div>

          <div className="side-card">
            <div className="side-head">
              <h4>Footer Depth Settings</h4>
            </div>
            <div className="field-block">
              <label>Padding Top: {state.depth.paddingTop}px</label>
              <input
                type="range"
                min="0"
                max="80"
                value={state.depth.paddingTop}
                onChange={function (e) { patch('depth', { paddingTop: parseInt(e.target.value, 10) }); }}
              />
            </div>
            <div className="field-block">
              <label>Padding Bottom: {state.depth.paddingBottom}px</label>
              <input
                type="range"
                min="0"
                max="80"
                value={state.depth.paddingBottom}
                onChange={function (e) { patch('depth', { paddingBottom: parseInt(e.target.value, 10) }); }}
              />
            </div>
            <div className="field-block" style={{ marginBottom: 0 }}>
              <label>Column Gap: {state.depth.columnGap}px</label>
              <input
                type="range"
                min="10"
                max="100"
                value={state.depth.columnGap}
                onChange={function (e) { patch('depth', { columnGap: parseInt(e.target.value, 10) }); }}
              />
            </div>
          </div>

          <div className="side-card">
            <div className="side-head">
              <h4>Live Preview</h4>
              <div className="device-tab-group">
                <button
                  type="button"
                  className={'device-tab ' + (previewDevice === 'desktop' ? 'active' : '')}
                  onClick={function () { setPreviewDevice('desktop'); }}
                >
                  <i className="fa-solid fa-desktop"></i> Desktop
                </button>
                <button
                  type="button"
                  className={'device-tab ' + (previewDevice === 'tablet' ? 'active' : '')}
                  onClick={function () { setPreviewDevice('tablet'); }}
                >
                  <i className="fa-solid fa-tablet-screen-button"></i> Tablet
                </button>
                <button
                  type="button"
                  className={'device-tab ' + (previewDevice === 'mobile' ? 'active' : '')}
                  onClick={function () { setPreviewDevice('mobile'); }}
                >
                  <i className="fa-solid fa-mobile-screen"></i> Mobile
                </button>
              </div>
            </div>
            <div className={'preview-frame device-' + previewDevice}>
              <div
                className={'footer-preview bg-' + previewBg + (modeClass ? ' ' + modeClass : '')}
                style={{
                  paddingTop: state.depth.paddingTop,
                  paddingBottom: state.depth.paddingBottom,
                  paddingLeft: 22,
                  paddingRight: 22,
                  color: state.style.textColor
                }}
              >
                <div className="footer-brandline">
                  <span
                    style={{
                      fontWeight: 800,
                      fontFamily: state.branding.font,
                      fontSize: state.branding.size,
                      color: state.branding.color
                    }}
                  >
                    {state.branding.siteTitle}
                  </span>
                  <span>{state.style.copyrightText}</span>
                </div>

                {state.branding.tagline && (
                  <div style={{ fontFamily: state.branding.taglineFont, fontSize: 12, opacity: 0.75, marginBottom: 6 }}>
                    {state.branding.tagline}
                  </div>
                )}
                {state.branding.metaLine && (
                  <div style={{ fontSize: 11, opacity: 0.55, marginBottom: 10 }}>{state.branding.metaLine}</div>
                )}

                <div
                  className={'footer-cols ' + colCountClass(state.columns.length)}
                  style={{ gap: state.depth.columnGap }}
                >
                  {state.columns.map(function (col, ci) {
                    return (
                      <div className="footer-col" key={ci}>
                        <h5 style={{ color: state.style.headingColor, fontFamily: state.font.family, fontSize: FONT_SIZES[state.font.size] }}>
                          {col.title}
                        </h5>
                        {col.links.map(function (link, li) {
                          return <a href="#" key={li}>{link}</a>;
                        })}
                      </div>
                    );
                  })}
                </div>

                {state.social.show && state.social.links.length > 0 && (
                  <div className="footer-social">
                    {state.social.links.map(function (l, i) {
                      return <i key={i} className={SOCIAL_ICONS[l.platform] || 'fa-solid fa-link'}></i>;
                    })}
                  </div>
                )}

                {state.newsletter.enabled && (
                  <div className="footer-newsletter-preview">
                    <span>{state.newsletter.title}</span>
                    <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                      <input type="text" placeholder={state.newsletter.placeholder} disabled style={{ flex: 1 }} />
                      <button type="button" disabled>{state.newsletter.buttonText}</button>
                    </div>
                  </div>
                )}

                {state.style.divider && <div className="footer-divider"></div>}

                <div className="footer-bottom-row">
                  {state.style.showCopyright && (
                    <div className="footer-copyright">{state.style.copyrightText}</div>
                  )}
                  {state.bottomBar.showMenu && state.bottomBar.links.length > 0 && (
                    <div className="footer-bottom-links">
                      {state.bottomBar.links.map(function (l, i) {
                        return <span key={i}>{l.label}</span>;
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="preview-tags">
              <span className="preview-tag">bg: {previewBg}</span>
              <span className="preview-tag">cols: {state.columns.length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}