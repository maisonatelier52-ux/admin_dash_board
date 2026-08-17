'use client';

import { useState, useEffect } from 'react';
import '../../../../styles/header-builder.css';
import { headerApi } from '../../../../apis/adminApi';

const LAYOUT_CLASS = {
  'Magazine (Classic)': 'layout-magazine',
  'Magazine Red Bar': 'layout-magazine-red',
  'Centered Logo': 'layout-centered',
  'Minimal': 'layout-minimal',
  'Split Layout': 'layout-split',
  'Editorial Masthead': 'layout-editorial'
};
const GRADIENT_LAYOUTS = ['Editorial Masthead'];

const TABS = [
  { id: 'layout', label: 'Layout', icon: 'fa-table-cells-large' },
  { id: 'menu', label: 'Menu', icon: 'fa-bars' },
  { id: 'topbar', label: 'Top Bar', icon: 'fa-window-maximize' },
  { id: 'masthead', label: 'Masthead Text', icon: 'fa-quote-left' },
  { id: 'branding', label: 'Logo & Branding', icon: 'fa-icons' },
  { id: 'rightside', label: 'Right Side', icon: 'fa-ellipsis-vertical' },
  { id: 'font', label: 'Font', icon: 'fa-font' },
  { id: 'breaking', label: 'Breaking News', icon: 'fa-tower-broadcast' },
  { id: 'mobile', label: 'Mobile', icon: 'fa-mobile-screen-button' }
];

const FONT_OPTIONS = [
  { value: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif", label: 'System Default' },
  { value: "'Playfair Display',serif", label: 'Playfair Display (Serif)' },
  { value: "Merriweather,serif", label: 'Merriweather (Serif)' },
  { value: "Georgia,serif", label: 'Georgia (Serif)' },
  { value: "Inter,sans-serif", label: 'Inter (Sans)' }
];
const FONT_SIZES = { small: '16px', medium: '19px', large: '23px' };

const LOGO_FONT_OPTIONS = [
  { value: "'Old English Text MT','UnifrakturMaguntia',serif", label: 'Old English (Masthead)' },
  { value: "Inter,-apple-system,sans-serif", label: 'Inter' },
  { value: "'Playfair Display',serif", label: 'Playfair Display' },
  { value: "Georgia,serif", label: 'Georgia (Serif)' },
  { value: "'Times New Roman',Times,serif", label: 'Times New Roman' }
];

const DEFAULT_STATE = {
  layout: 'Editorial Masthead',
  menu: ['Home', 'World', 'Politics', 'Sports', 'Tech'],
  topbar: { enabled: true, bg: '#121212', text: '#ffffff', content: 'Friday, July 3, 2026  |  Subscribe for $1/mo', align: 'center' },
  masthead: {
    quote: 'Clarity, depth, and the courage to ask harder questions.',
    established: 'Est. 1988 \u00b7 London \u00b7 New York \u00b7 Singapore',
    tagline: 'Power \u00b7 Technology \u00b7 Profiles \u00b7 Wealth \u00b7 Finance \u00b7 Lifestyle \u00b7 Culture'
  },
  branding: {
    logoType: 'Image Logo',
    siteTitle: 'The Daily Herald',
    font: LOGO_FONT_OPTIONS[0].value,
    fontLabel: LOGO_FONT_OPTIONS[0].label,
    size: 38,
    weight: 'Bold',
    color: '#111111',
    letterSpacing: 0
  },
  rightside: { search: true, login: true, subscribe: true },
  font: { family: FONT_OPTIONS[0].value, label: FONT_OPTIONS[0].label, size: 'medium' },
  breaking: { enabled: false, text: 'Markets rally as inflation cools more than expected' },
  mobile: { style: 'Hamburger Slide-in', showTopbar: true, simulating: false }
};

const LAYOUT_OPTIONS = [
  { id: 'Magazine (Classic)' },
  { id: 'Magazine Red Bar' },
  { id: 'Centered Logo' },
  { id: 'Minimal' },
  { id: 'Split Layout' },
  { id: 'Editorial Masthead' }
];

const MOBILE_STYLES = [
  { id: 'Hamburger Slide-in', icon: 'fa-bars' },
  { id: 'Hamburger Dropdown', icon: 'fa-list' },
  { id: 'Bottom Nav Bar', icon: 'fa-table-cells' },
  { id: 'Full-screen Overlay', icon: 'fa-expand' }
];

function LayoutPreviewBox({ id }) {
  if (id === 'Magazine (Classic)') {
    return (
      <div className="preview-box">
        <div className="bar dark"></div>
        <div className="bar gray"></div>
        <div className="bar blue"></div>
        <div className="row-mini">
          <div className="bar gray-sm"></div>
          <div className="bar gray-sm"></div>
          <div className="bar gray-sm"></div>
        </div>
      </div>
    );
  }
  if (id === 'Magazine Red Bar') {
    return (
      <div className="preview-box">
        <div className="bar dark"></div>
        <div className="bar gray"></div>
        <div className="bar red"></div>
        <div className="row-mini">
          <div className="bar red-sm"></div>
          <div className="bar gray-sm"></div>
        </div>
      </div>
    );
  }
  if (id === 'Centered Logo') {
    return (
      <div className="preview-box" style={{ alignItems: 'center' }}>
        <div className="bar dark" style={{ width: '40%' }}></div>
      </div>
    );
  }
  if (id === 'Minimal') {
    return (
      <div className="preview-box" style={{ flexDirection: 'row', alignItems: 'center' }}>
        <div className="bar dark" style={{ width: '35%' }}></div>
        <div className="bar gray-sm" style={{ width: '35%', marginLeft: 'auto' }}></div>
      </div>
    );
  }
  if (id === 'Split Layout') {
    return (
      <div className="preview-box" style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <div className="bar gray-sm" style={{ width: '25%' }}></div>
        <div className="bar dark" style={{ width: '30%' }}></div>
        <div className="bar gray-sm" style={{ width: '25%', marginLeft: 'auto' }}></div>
      </div>
    );
  }
  // Editorial Masthead
  return (
    <div className="preview-box" style={{ padding: 0 }}>
      <div style={{ height: 6, background: 'linear-gradient(90deg,#ff2d2d,#ff7a18,#f5c518)' }}></div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 6, padding: 8 }}>
        <div className="bar dark" style={{ width: '45%', margin: '0 auto' }}></div>
        <div className="row-mini" style={{ justifyContent: 'center' }}>
          <div className="bar gray-sm" style={{ width: '12%' }}></div>
          <div className="bar gray-sm" style={{ width: '12%' }}></div>
          <div className="bar gray-sm" style={{ width: '12%' }}></div>
        </div>
      </div>
    </div>
  );
}

export default function HeaderBuilderPage() {
  const [state, setState] = useState(DEFAULT_STATE);
  const [activeTab, setActiveTab] = useState('layout');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [previewDevice, setPreviewDevice] = useState('desktop');

  useEffect(function () {
    let cancelled = false;
    headerApi.get()
      .then(function (res) {
        if (cancelled) return;
        const data = res && res.data;
        if (data && Object.keys(data).length > 0) {
          setState(Object.assign({}, DEFAULT_STATE, data));
        }
      })
      .catch(function (err) {
        if (!cancelled) setError(err.message || 'Failed to load header settings.');
      })
      .finally(function () {
        if (!cancelled) setLoading(false);
      });
    return function () { cancelled = true; };
  }, []);

  function patch(section, updates) {
    setState(function (prev) {
      return Object.assign({}, prev, { [section]: Object.assign({}, prev[section], updates) });
    });
  }

  function setLayout(id) {
    setState(function (prev) { return Object.assign({}, prev, { layout: id }); });
  }

  function updateMenuItem(i, value) {
    setState(function (prev) {
      const menu = prev.menu.slice();
      menu[i] = value;
      return Object.assign({}, prev, { menu: menu });
    });
  }

  function deleteMenuItem(i) {
    setState(function (prev) {
      const menu = prev.menu.slice();
      menu.splice(i, 1);
      return Object.assign({}, prev, { menu: menu });
    });
  }

  function addMenuItem() {
    setState(function (prev) {
      return Object.assign({}, prev, { menu: [...prev.menu, 'New Link'] });
    });
  }

  const [saved, setSaved] = useState(false);
  function handleSaveClick() {
    setSaving(true);
    setError('');
    headerApi.save(state)
      .then(function () {
        setSaved(true);
        setTimeout(function () { setSaved(false); }, 1400);
      })
      .catch(function (err) {
        setError(err.message || 'Failed to save header settings.');
      })
      .finally(function () {
        setSaving(false);
      });
  }

  function handleReset() {
    setState(DEFAULT_STATE);
    setActiveTab('layout');
  }

  if (loading) {
    return (
      <div className="hdr-builder">
        <div className="page-head">
          <div>
            <h1>Header Builder</h1>
            <p>Loading your saved header settings…</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="hdr-builder">
      <div className="page-head">
        <div>
          <h1>Header Builder</h1>
          <p>Design your site's header: layout, menu, top bar, and mobile behavior. Applies site-wide.</p>
          {error && <p style={{ color: '#dc2626', marginTop: 4 }}>{error}</p>}
        </div>
        <div className="head-actions">
          <button className="btn btn-outline" onClick={handleReset}>
            <i className="fa-solid fa-rotate-left"></i>Reset to Default
          </button>
          <button className="btn btn-primary" onClick={handleSaveClick} disabled={saving}>
            <i className={'fa-solid ' + (saved ? 'fa-check' : 'fa-floppy-disk')}></i>
            {saving ? 'Saving…' : saved ? 'Saved!' : 'Save Header'}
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
              <h3>Header Layout</h3>
              <p className="hint">Choose a header layout structure.</p>
              <div className="layout-grid">
                {LAYOUT_OPTIONS.map(function (l) {
                  return (
                    <div
                      key={l.id}
                      className={'layout-option ' + (state.layout === l.id ? 'selected' : '')}
                      onClick={function () { setLayout(l.id); }}
                    >
                      <LayoutPreviewBox id={l.id} />
                      <label className="radio-label"><span className="radio-dot"></span>{l.id}</label>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'menu' && (
            <div className="tab-panel active">
              <h3>Menu Items</h3>
              <p className="hint">Add, rename, remove, and reorder the links shown in your header navigation.</p>
              <div className="menu-editor">
                {state.menu.map(function (item, i) {
                  return (
                    <div className="menu-item-row" key={i}>
                      <i className="fa-solid fa-grip-vertical grip"></i>
                      <input
                        type="text"
                        value={item}
                        onChange={function (e) { updateMenuItem(i, e.target.value); }}
                      />
                      <button className="del-btn" onClick={function () { deleteMenuItem(i); }}>
                        <i className="fa-solid fa-trash-can"></i>
                      </button>
                    </div>
                  );
                })}
              </div>
              <button className="btn btn-outline btn-sm" onClick={addMenuItem}>
                <i className="fa-solid fa-plus"></i>Add menu item
              </button>
            </div>
          )}

          {activeTab === 'topbar' && (
            <div className="tab-panel active">
              <h3>Top Bar</h3>
              <p className="hint">A slim strip above the main header - great for the date, a promo, or social links.</p>
              <div className="field-row">
                <label><i className="fa-solid fa-window-maximize"></i>Enable Top Bar</label>
                <div
                  className={'toggle ' + (state.topbar.enabled ? 'on' : '')}
                  onClick={function () { patch('topbar', { enabled: !state.topbar.enabled }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-block">
                <label>Top bar content</label>
                <input
                  type="text"
                  className="text-input"
                  value={state.topbar.content}
                  onChange={function (e) { patch('topbar', { content: e.target.value }); }}
                />
              </div>
              <div className="field-block">
                <label>Text alignment</label>
                <div className="align-group">
                  {['left', 'center', 'right'].map(function (a) {
                    return (
                      <div
                        key={a}
                        className={'align-btn ' + (state.topbar.align === a ? 'active' : '')}
                        onClick={function () { patch('topbar', { align: a }); }}
                      >
                        <i className={'fa-solid fa-align-' + a}></i>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="field-block">
                <label>Colors</label>
                <div className="color-fields">
                  <div className="color-field">
                    <label>Background</label>
                    <div className="color-input">
                      <input
                        type="color"
                        value={state.topbar.bg}
                        onChange={function (e) { patch('topbar', { bg: e.target.value }); }}
                      />
                      <input
                        type="text"
                        value={state.topbar.bg}
                        onChange={function (e) { patch('topbar', { bg: e.target.value }); }}
                      />
                    </div>
                  </div>
                  <div className="color-field">
                    <label>Text</label>
                    <div className="color-input">
                      <input
                        type="color"
                        value={state.topbar.text}
                        onChange={function (e) { patch('topbar', { text: e.target.value }); }}
                      />
                      <input
                        type="text"
                        value={state.topbar.text}
                        onChange={function (e) { patch('topbar', { text: e.target.value }); }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'masthead' && (
            <div className="tab-panel active">
              <h3>Masthead Text</h3>
              <p className="hint">Edit the quote, established line and tagline shown around your logo.</p>
              <div className="field-block">
                <label>Quote (left side)</label>
                <input
                  type="text"
                  className="text-input"
                  value={state.masthead.quote}
                  onChange={function (e) { patch('masthead', { quote: e.target.value }); }}
                />
              </div>
              <div className="field-block">
                <label>Established line (right side)</label>
                <input
                  type="text"
                  className="text-input"
                  value={state.masthead.established}
                  onChange={function (e) { patch('masthead', { established: e.target.value }); }}
                />
              </div>
              <div className="field-block">
                <label>Tagline (below logo)</label>
                <input
                  type="text"
                  className="text-input"
                  value={state.masthead.tagline}
                  onChange={function (e) { patch('masthead', { tagline: e.target.value }); }}
                />
              </div>
            </div>
          )}

          {activeTab === 'branding' && (
            <div className="tab-panel active">
              <h3>Logo &amp; Branding</h3>
              <p className="hint">Choose logo type and customize its appearance.</p>
              <div className="field-row-2">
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
                  <label>Site Title</label>
                  <input
                    type="text"
                    className="text-input"
                    value={state.branding.siteTitle}
                    onChange={function (e) { patch('branding', { siteTitle: e.target.value }); }}
                  />
                </div>
              </div>

              <div className="field-block">
                <label>Font Family</label>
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
                        <span className="font-option-sample" style={{ fontFamily: f.value }}>{state.branding.siteTitle || 'HighTableNews'}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="field-block">
                <label>Logo preview</label>
                <div
                  style={{
                    fontFamily: state.branding.font,
                    fontSize: state.branding.size,
                    fontWeight: state.branding.weight === 'Bold' ? 700 : state.branding.weight === 'Semi-bold' ? 600 : 400,
                    color: state.branding.color,
                    letterSpacing: state.branding.letterSpacing + 'px',
                    textAlign: 'center',
                    padding: '14px 0'
                  }}
                >
                  {state.branding.siteTitle || 'HighTableNews'}
                </div>
              </div>

              <div className="field-row-3">
                <div className="field-block">
                  <label>Logo Size: {state.branding.size}px</label>
                  <input
                    type="range"
                    min="18"
                    max="64"
                    value={state.branding.size}
                    onChange={function (e) { patch('branding', { size: parseInt(e.target.value, 10) }); }}
                  />
                </div>
                <div className="field-block">
                  <label>Font Weight</label>
                  <select
                    className="text-input"
                    value={state.branding.weight}
                    onChange={function (e) { patch('branding', { weight: e.target.value }); }}
                  >
                    <option>Regular</option>
                    <option>Semi-bold</option>
                    <option>Bold</option>
                  </select>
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
                <label>Letter Spacing: {state.branding.letterSpacing}px</label>
                <input
                  type="range"
                  min="-2"
                  max="10"
                  value={state.branding.letterSpacing}
                  onChange={function (e) { patch('branding', { letterSpacing: parseInt(e.target.value, 10) }); }}
                />
              </div>
            </div>
          )}

          {activeTab === 'rightside' && (
            <div className="tab-panel active">
              <h3>Right Side Controls</h3>
              <p className="hint">Choose which utility icons and actions appear on the right of your header.</p>
              <div className="field-row">
                <label><i className="fa-solid fa-magnifying-glass"></i>Search Icon</label>
                <div
                  className={'toggle ' + (state.rightside.search ? 'on' : '')}
                  onClick={function () { patch('rightside', { search: !state.rightside.search }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-right-to-bracket"></i>Login Button</label>
                <div
                  className={'toggle ' + (state.rightside.login ? 'on' : '')}
                  onClick={function () { patch('rightside', { login: !state.rightside.login }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-star"></i>Subscribe Button</label>
                <div
                  className={'toggle ' + (state.rightside.subscribe ? 'on' : '')}
                  onClick={function () { patch('rightside', { subscribe: !state.rightside.subscribe }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'font' && (
            <div className="tab-panel active">
              <h3>Header Font</h3>
              <p className="hint">Set the typeface and size used for your site name and menu.</p>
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
                <label>Size</label>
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

          {activeTab === 'breaking' && (
            <div className="tab-panel active">
              <h3>Breaking News Bar</h3>
              <p className="hint">Show an attention-grabbing ticker below the header for urgent stories.</p>
              <div className="field-row">
                <label><i className="fa-solid fa-tower-broadcast"></i>Enable Breaking News Bar</label>
                <div
                  className={'toggle ' + (state.breaking.enabled ? 'on' : '')}
                  onClick={function () { patch('breaking', { enabled: !state.breaking.enabled }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-block">
                <label>Headline text</label>
                <input
                  type="text"
                  className="text-input"
                  value={state.breaking.text}
                  onChange={function (e) { patch('breaking', { text: e.target.value }); }}
                />
              </div>
            </div>
          )}

          {activeTab === 'mobile' && (
            <div className="tab-panel active">
              <h3>Mobile Header</h3>
              <p className="hint">Choose how the header collapses and behaves on small screens.</p>
              <div className="mobile-style-grid">
                {MOBILE_STYLES.map(function (m) {
                  return (
                    <div
                      key={m.id}
                      className={'mobile-style-card ' + (state.mobile.style === m.id ? 'selected' : '')}
                      onClick={function () { patch('mobile', { style: m.id }); }}
                    >
                      <i className={'fa-solid ' + m.icon}></i>
                      <span>{m.id}</span>
                    </div>
                  );
                })}
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-window-maximize"></i>Show Top Bar on Mobile</label>
                <div
                  className={'toggle ' + (state.mobile.showTopbar ? 'on' : '')}
                  onClick={function () { patch('mobile', { showTopbar: !state.mobile.showTopbar }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
              <button
                className="btn btn-outline btn-sm"
                style={{ marginTop: 18 }}
                onClick={function () { setPreviewDevice(previewDevice === 'mobile' ? 'desktop' : 'mobile'); }}
              >
                <i className={'fa-solid ' + (previewDevice === 'mobile' ? 'fa-desktop' : 'fa-mobile-screen-button')}></i>
                {previewDevice === 'mobile' ? 'Back to desktop width' : 'Preview at mobile width'}
              </button>
            </div>
          )}
        </div>

        <div className="builder-sidebar">
          <div className="side-card">
            <div className="side-head">
              <h4><i className="fa-solid fa-window-maximize"></i>Top Bar</h4>
              <a style={{ cursor: 'pointer' }} onClick={function () { setActiveTab('topbar'); }}>
                Edit <i className="fa-solid fa-chevron-right"></i>
              </a>
            </div>
            <div className="field-row">
              <label>Enable Top Bar</label>
              <div
                className={'toggle ' + (state.topbar.enabled ? 'on' : '')}
                onClick={function () { patch('topbar', { enabled: !state.topbar.enabled }); }}
              >
                <div className="knob"></div>
              </div>
            </div>
            <div className="color-fields">
              <div className="color-field">
                <label>Background</label>
                <div className="color-input">
                  <input
                    type="color"
                    value={state.topbar.bg}
                    onChange={function (e) { patch('topbar', { bg: e.target.value }); }}
                  />
                  <input
                    type="text"
                    value={state.topbar.bg}
                    onChange={function (e) { patch('topbar', { bg: e.target.value }); }}
                  />
                </div>
              </div>
              <div className="color-field">
                <label>Text</label>
                <div className="color-input">
                  <input
                    type="color"
                    value={state.topbar.text}
                    onChange={function (e) { patch('topbar', { text: e.target.value }); }}
                  />
                  <input
                    type="text"
                    value={state.topbar.text}
                    onChange={function (e) { patch('topbar', { text: e.target.value }); }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="side-card">
            <div className="side-head">
              <h4><i className="fa-solid fa-ellipsis-vertical"></i>Right Side Controls</h4>
              <a style={{ cursor: 'pointer' }} onClick={function () { setActiveTab('rightside'); }}>
                Edit <i className="fa-solid fa-chevron-right"></i>
              </a>
            </div>
            <div className="field-row">
              <label><i className="fa-solid fa-magnifying-glass"></i>Search Icon</label>
              <div
                className={'toggle ' + (state.rightside.search ? 'on' : '')}
                onClick={function () { patch('rightside', { search: !state.rightside.search }); }}
              >
                <div className="knob"></div>
              </div>
            </div>
            <div className="field-row">
              <label><i className="fa-solid fa-right-to-bracket"></i>Login Button</label>
              <div
                className={'toggle ' + (state.rightside.login ? 'on' : '')}
                onClick={function () { patch('rightside', { login: !state.rightside.login }); }}
              >
                <div className="knob"></div>
              </div>
            </div>
            <div className="field-row">
              <label><i className="fa-solid fa-star"></i>Subscribe Button</label>
              <div
                className={'toggle ' + (state.rightside.subscribe ? 'on' : '')}
                onClick={function () { patch('rightside', { subscribe: !state.rightside.subscribe }); }}
              >
                <div className="knob"></div>
              </div>
            </div>
          </div>

          <div className="side-card">
            <div className="side-head">
              <h4><i className="fa-solid fa-eye"></i>Live Preview</h4>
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
              {state.topbar.enabled && (
                <div
                  className="preview-topbar"
                  style={{
                    background: state.topbar.bg,
                    color: state.topbar.text,
                    justifyContent: state.topbar.align === 'left' ? 'flex-start' : state.topbar.align === 'right' ? 'flex-end' : 'center'
                  }}
                >
                  <span>{state.topbar.content}</span>
                </div>
              )}
              {GRADIENT_LAYOUTS.indexOf(state.layout) !== -1 && <div className="preview-topgrad"></div>}

              {state.layout === 'Editorial Masthead' && previewDevice !== 'mobile' && (
                <div className="preview-masthead-row">
                  <span className="preview-masthead-quote">&ldquo;{state.masthead.quote}&rdquo;</span>
                  <span className="preview-masthead-established">{state.masthead.established}</span>
                </div>
              )}

              <div className={'preview-body ' + LAYOUT_CLASS[state.layout]}>
                <div className="preview-mobilebar">
                  <i className="fa-solid fa-bars"></i>
                  {state.branding.logoType === 'Text Logo' ? (
                    <span
                      className="site-name"
                      style={{
                        fontFamily: state.branding.font,
                        fontSize: 15,
                        fontWeight: state.branding.weight === 'Bold' ? 700 : state.branding.weight === 'Semi-bold' ? 600 : 400,
                        color: state.branding.color,
                      }}
                    >
                      {state.branding.siteTitle}
                    </span>
                  ) : (
                    <img src="/site-assets/images/The-Capitalism-Blog-logo.svg" alt="Logo" style={{ height: 22 }} />
                  )}
                  <i className="fa-solid fa-magnifying-glass" style={{ fontSize: 14 }}></i>
                </div>
                {state.branding.logoType === 'Text Logo' ? (
                  <div
                    className="site-name"
                    style={{
                      fontFamily: state.branding.font,
                      fontSize: Math.min(state.branding.size, previewDevice === 'desktop' ? 44 : 30),
                      fontWeight: state.branding.weight === 'Bold' ? 700 : state.branding.weight === 'Semi-bold' ? 600 : 400,
                      color: state.branding.color,
                      letterSpacing: state.branding.letterSpacing + 'px',
                    }}
                  >
                    {state.branding.siteTitle}
                  </div>
                ) : (
                  <div className="site-name" style={{ display: 'flex', justifyContent: LAYOUT_CLASS[state.layout] === 'layout-magazine' || LAYOUT_CLASS[state.layout] === 'layout-magazine-red' ? 'flex-start' : 'center' }}>
                    <img
                      src="/site-assets/images/The-Capitalism-Blog-logo.svg"
                      alt="Logo"
                      style={{ height: previewDevice === 'desktop' ? 40 : 30 }}
                    />
                  </div>
                )}

                {state.layout === 'Editorial Masthead' && (
                  <div className="preview-masthead-tagline">{state.masthead.tagline}</div>
                )}

                <div className="preview-menu-row">
                  <div className="menu">
                    {state.menu.map(function (m, i) {
                      return (
                        <span key={i}>
                          {i > 0 && <span style={{ opacity: 0.5 }}> &middot; </span>}
                          {m}
                        </span>
                      );
                    })}
                  </div>
                  <div className="preview-rightside">
                    {state.rightside.search && <i className="fa-solid fa-magnifying-glass"></i>}
                    {state.rightside.login && <i className="fa-solid fa-right-to-bracket"></i>}
                    {state.rightside.subscribe && <span className="subscribe-chip">Subscribe</span>}
                  </div>
                </div>
              </div>
              <div className="preview-breaking" style={{ display: state.breaking.enabled ? 'flex' : 'none' }}>
                <span className="breaking-label">BREAKING</span>
                <span className="breaking-text">{state.breaking.text}</span>
              </div>
            </div>
            <div className="foot-note">Reflects your &quot;{state.layout}&quot; layout selection.</div>
          </div>
        </div>
      </div>
    </div>
  );
}