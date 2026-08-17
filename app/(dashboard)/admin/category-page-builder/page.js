'use client';

import { useState, useEffect } from 'react';
import '../../../../styles/category-page-builder.css';
import { pageBuilderApi, categoriesApi } from '../../../../apis/adminApi';

const TABS = [
  { id: 'layout', label: 'Layout', icon: 'fa-solid fa-table-cells-large' },
  { id: 'header', label: 'Category Header', icon: 'fa-regular fa-square' },
  { id: 'listing', label: 'Article Listing', icon: 'fa-solid fa-table-cells' },
  { id: 'sidebar', label: 'Sidebar', icon: 'fa-regular fa-window-restore' },
  { id: 'filters', label: 'Filters & Pagination', icon: 'fa-solid fa-arrow-down-wide-short' },
  { id: 'font', label: 'Font', icon: 'fa-solid fa-font' }
];

const LAYOUT_IDS = ['Grid', 'List', 'Grid + Sidebar', 'Masonry', 'Magazine Mix', 'Compact List'];
const TITLE_SIZES = { small: '14px', medium: '17px', large: '21px' };
const SAMPLE_ARTICLES = [
  { title: 'New AI Chip Unveiled', excerpt: 'A next-gen chip promises major speed gains.' },
  { title: '5G Rollout Expands', excerpt: 'Carriers push coverage into more regions.' },
  { title: "Startup Raises $40M", excerpt: 'Funding round led by top venture firms.' },
  { title: 'App Update Adds Widgets', excerpt: 'The redesign focuses on home screen tools.' }
];
const FONT_OPTIONS = [
  { value: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif", label: 'System Default' },
  { value: "'Playfair Display',Georgia,serif", label: 'Playfair Display (Serif)' },
  { value: "Georgia,serif", label: 'Georgia (Serif)' },
  { value: "Merriweather,Georgia,serif", label: 'Merriweather (Serif)' }
];

const DEFAULT_STATE = {
  layout: 'Grid',
  header: {
    showDescription: true,
    showArticleCount: true,
    title: 'Technology',
    description: 'Latest in tech, gadgets & AI',
    articleCount: 128,
    background: 'dark'
  },
  listing: { perRow: 3, showExcerpt: true, showAuthor: false, showTag: true },
  widgets: [
    { name: 'Popular Posts', enabled: true },
    { name: 'Tags Cloud', enabled: true },
    { name: 'Newsletter Signup', enabled: false }
  ],
  filters: { showBar: true, paginationType: 'Numbered Pages', perPage: 12 },
  font: { family: FONT_OPTIONS[0].value, label: FONT_OPTIONS[0].label, titleSize: 'medium' }
};

function LayoutPreviewBox({ id }) {
  if (id === 'Grid') {
    return (
      <div className="preview-box">
        <div className="lp-col">
          <div className="lp-row"><div className="lp-card"></div><div className="lp-card"></div><div className="lp-card"></div></div>
          <div className="lp-row"><div className="lp-card"></div><div className="lp-card"></div><div className="lp-card"></div></div>
        </div>
      </div>
    );
  }
  if (id === 'List') {
    return (
      <div className="preview-box">
        <div className="lp-col" style={{ justifyContent: 'center', gap: 8 }}>
          <div className="lp-row" style={{ alignItems: 'center' }}><div className="bar dot"></div><div className="bar" style={{ width: '80%' }}></div></div>
          <div className="lp-row" style={{ alignItems: 'center' }}><div className="bar dot"></div><div className="bar" style={{ width: '70%' }}></div></div>
          <div className="lp-row" style={{ alignItems: 'center' }}><div className="bar dot"></div><div className="bar" style={{ width: '75%' }}></div></div>
        </div>
      </div>
    );
  }
  if (id === 'Grid + Sidebar') {
    return (
      <div className="preview-box">
        <div className="lp-col">
          <div className="lp-row"><div className="lp-card"></div><div className="lp-card"></div></div>
          <div className="lp-row"><div className="lp-card"></div><div className="lp-card"></div></div>
        </div>
        <div className="sidebar-box"></div>
      </div>
    );
  }
  if (id === 'Masonry') {
    return (
      <div className="preview-box">
        <div className="lp-card masonry-tall"></div>
        <div className="lp-card masonry-short"></div>
        <div className="lp-card masonry-tall"></div>
      </div>
    );
  }
  if (id === 'Magazine Mix') {
    return (
      <div className="preview-box">
        <div className="magazine-hero"></div>
        <div className="lp-col">
          <div className="lp-card" style={{ flex: 1 }}></div>
          <div className="lp-card" style={{ flex: 1 }}></div>
        </div>
      </div>
    );
  }
  // Compact List
  return (
    <div className="preview-box">
      <div className="lp-col" style={{ justifyContent: 'center', gap: 6 }}>
        <div className="bar thin" style={{ width: '95%' }}></div>
        <div className="bar thin" style={{ width: '88%' }}></div>
        <div className="bar thin" style={{ width: '92%' }}></div>
        <div className="bar thin" style={{ width: '80%' }}></div>
      </div>
    </div>
  );
}

export default function CategoryPageBuilderPage() {
  const [state, setState] = useState(DEFAULT_STATE);
  const [activeTab, setActiveTab] = useState('layout');
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [previewDevice, setPreviewDevice] = useState('desktop');
  const [previewKey, setPreviewKey] = useState(0);
  const [previewUrl, setPreviewUrl] = useState('');

  useEffect(function () {
    let cancelled = false;
    pageBuilderApi.get('category')
      .then(function (res) {
        if (cancelled) return;
        const data = res && res.data;
        if (data && Object.keys(data).length > 0) {
          setState(Object.assign({}, DEFAULT_STATE, data));
        }
      })
      .catch(function (err) {
        if (!cancelled) setError(err.message || 'Failed to load category page settings.');
      })
      .finally(function () {
        if (!cancelled) setLoading(false);
      });

    categoriesApi.list()
      .then(function (res) {
        if (cancelled) return;
        const list = res && res.data;
        const knownSlugs = ['world', 'us', 'business', 'finance', 'entertainment', 'technology', 'politics', 'sports'];
        const match = (list || []).find(function (c) {
          return c.name && knownSlugs.indexOf(c.name.toLowerCase()) !== -1;
        });
        if (match) {
          setPreviewUrl('/' + match.name.toLowerCase());
        }
      })
      .catch(function () { /* preview link is optional, ignore failures */ });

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

  function toggleWidget(i) {
    setState(function (prev) {
      const widgets = prev.widgets.map(function (w, idx) {
        return idx === i ? Object.assign({}, w, { enabled: !w.enabled }) : w;
      });
      return Object.assign({}, prev, { widgets: widgets });
    });
  }

  function handleSaveClick() {
    setSaving(true);
    setError('');
    pageBuilderApi.save('category', state)
      .then(function () {
        setSaved(true);
        setPreviewKey(function (k) { return k + 1; });
        setTimeout(function () { setSaved(false); }, 1400);
      })
      .catch(function (err) {
        setError(err.message || 'Failed to save category page settings.');
      })
      .finally(function () {
        setSaving(false);
      });
  }

  function handleReset() {
    setState(DEFAULT_STATE);
    setActiveTab('layout');
  }

  // ---- Derived preview values ----
  const hasSidebar = state.layout === 'Grid + Sidebar';
  const isList = state.layout === 'List' || state.layout === 'Compact List';
  const isMasonry = state.layout === 'Masonry';
  const isMagazine = state.layout === 'Magazine Mix';
  const perRow = state.listing.perRow;
  const count = perRow >= 4 ? 4 : 3;

  let listingClass = 'preview-listing';
  let listingStyle = { flex: 1, paddingLeft: 0, paddingRight: 0 };
  if (isList) {
    listingClass += ' list1';
  } else if (hasSidebar) {
    listingClass += ' grid2';
  } else {
    listingClass += perRow === 2 ? ' grid2' : ' grid3';
    listingStyle.gridTemplateColumns = perRow === 4 ? '1fr 1fr 1fr 1fr' : perRow === 2 ? '1fr 1fr' : '1fr 1fr 1fr';
  }

  const previewArticles = SAMPLE_ARTICLES.slice(0, isList ? SAMPLE_ARTICLES.length : count);
  const activeWidgets = state.widgets.filter(function (w) { return w.enabled; });

  const subParts = [];
  if (state.header.showArticleCount) subParts.push(state.header.articleCount + ' articles');
  if (state.header.showDescription) subParts.push(state.header.description);

  if (loading) {
    return (
      <div className="category-page-builder">
        <div className="page-head">
          <div>
            <h1>Category Page Builder</h1>
            <p>Loading your saved category page settings…</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="category-page-builder">
      <div className="page-head">
        <div>
          <h1>Category Page Builder</h1>
          <p>Design how category/section pages (e.g. /category/technology) look. Applies to every category.</p>
          {error && <p style={{ color: '#dc2626', marginTop: 4 }}>{error}</p>}
        </div>
        <div className="head-actions">
          <button className="btn btn-outline" onClick={handleReset}>
            <i className="fa-solid fa-rotate-left"></i>Reset to Default
          </button>
          <button className="btn btn-primary" onClick={handleSaveClick} disabled={saving}>
            <i className={'fa-solid ' + (saved ? 'fa-check' : 'fa-floppy-disk')}></i>
            {saving ? 'Saving…' : saved ? 'Saved!' : 'Save Category Page'}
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
                  <i className={t.icon}></i>{t.label}
                </div>
              );
            })}
          </div>

          {activeTab === 'layout' && (
            <div className="tab-panel active">
              <h3>Category Layout</h3>
              <p className="hint">Choose how articles are arranged on the category page.</p>
              <div className="layout-grid">
                {LAYOUT_IDS.map(function (id) {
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
            </div>
          )}

          {activeTab === 'header' && (
            <div className="tab-panel active">
              <h3>Category Header</h3>
              <p className="hint">Control the banner shown at the top of each category page.</p>
              <div className="field-row">
                <label><i className="fa-solid fa-align-left"></i>Description</label>
                <div className={'toggle ' + (state.header.showDescription ? 'on' : '')} onClick={function () { patch('header', { showDescription: !state.header.showDescription }); }}>
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-hashtag"></i>Article Count</label>
                <div className={'toggle ' + (state.header.showArticleCount ? 'on' : '')} onClick={function () { patch('header', { showArticleCount: !state.header.showArticleCount }); }}>
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-block" style={{ marginTop: 18 }}>
                <label>Example category name</label>
                <input
                  type="text"
                  className="text-input"
                  value={state.header.title}
                  onChange={function (e) { patch('header', { title: e.target.value }); }}
                />
              </div>
              <div className="field-block">
                <label>Example description</label>
                <input
                  type="text"
                  className="text-input"
                  value={state.header.description}
                  onChange={function (e) { patch('header', { description: e.target.value }); }}
                />
              </div>
              <div className="field-block">
                <label>Header background</label>
                <select
                  className="select-input"
                  value={state.header.background}
                  onChange={function (e) { patch('header', { background: e.target.value }); }}
                >
                  <option value="dark">Dark</option>
                  <option value="light">Light</option>
                  <option value="brand">Brand Color</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'listing' && (
            <div className="tab-panel active">
              <h3>Article Listing</h3>
              <p className="hint">Control how each article card appears in the listing.</p>
              <div className="field-block">
                <label>Cards per row</label>
                <div className="size-group">
                  {[2, 3, 4].map(function (n) {
                    return (
                      <div
                        key={n}
                        className={'size-btn ' + (state.listing.perRow === n ? 'active' : '')}
                        onClick={function () { patch('listing', { perRow: n }); }}
                      >
                        {n}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-align-justify"></i>Show excerpt</label>
                <div className={'toggle ' + (state.listing.showExcerpt ? 'on' : '')} onClick={function () { patch('listing', { showExcerpt: !state.listing.showExcerpt }); }}>
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-user"></i>Show author</label>
                <div className={'toggle ' + (state.listing.showAuthor ? 'on' : '')} onClick={function () { patch('listing', { showAuthor: !state.listing.showAuthor }); }}>
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-tag"></i>Show category tag on card</label>
                <div className={'toggle ' + (state.listing.showTag ? 'on' : '')} onClick={function () { patch('listing', { showTag: !state.listing.showTag }); }}>
                  <div className="knob"></div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sidebar' && (
            <div className="tab-panel active">
              <h3>Sidebar Widgets</h3>
              <p className="hint">Choose which widgets appear in the sidebar (used by layouts with a sidebar).</p>
              <div id="widgetsEditor">
                {state.widgets.map(function (w, i) {
                  return (
                    <div className="widget-row" key={w.name}>
                      <i className="fa-solid fa-grip-vertical grip"></i>
                      <span>{w.name}</span>
                      <div className={'toggle ' + (w.enabled ? 'on' : '')} onClick={function () { toggleWidget(i); }}>
                        <div className="knob"></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'filters' && (
            <div className="tab-panel active">
              <h3>Filters &amp; Pagination</h3>
              <p className="hint">Control sorting, filtering, and how readers move through articles.</p>
              <div className="field-row">
                <label><i className="fa-solid fa-filter"></i>Show sort &amp; filter bar</label>
                <div className={'toggle ' + (state.filters.showBar ? 'on' : '')} onClick={function () { patch('filters', { showBar: !state.filters.showBar }); }}>
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-block" style={{ marginTop: 18 }}>
                <label>Pagination type</label>
                <select
                  className="select-input"
                  value={state.filters.paginationType}
                  onChange={function (e) { patch('filters', { paginationType: e.target.value }); }}
                >
                  <option>Numbered Pages</option>
                  <option>Load More Button</option>
                  <option>Infinite Scroll</option>
                </select>
              </div>
              <div className="field-block">
                <label>Articles per page</label>
                <div className="size-group">
                  {[6, 12, 24].map(function (n) {
                    return (
                      <div
                        key={n}
                        className={'size-btn ' + (state.filters.perPage === n ? 'active' : '')}
                        onClick={function () { patch('filters', { perPage: n }); }}
                      >
                        {n}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'font' && (
            <div className="tab-panel active">
              <h3>Category Font</h3>
              <p className="hint">Set the typeface used for category titles and card headlines.</p>
              <div style={{ border: '1px solid var(--border)', borderRadius: 10, padding: 22, textAlign: 'center', marginBottom: 18, background: '#fafafa' }}>
                <div style={{ fontSize: 34, fontWeight: 800, marginBottom: 6, fontFamily: state.font.family }}>Aa</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{state.font.label}</div>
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
                <label>Title size</label>
                <div className="size-group">
                  {['small', 'medium', 'large'].map(function (sz) {
                    return (
                      <div
                        key={sz}
                        className={'size-btn ' + (state.font.titleSize === sz ? 'active' : '')}
                        onClick={function () { patch('font', { titleSize: sz }); }}
                      >
                        {sz.charAt(0).toUpperCase() + sz.slice(1)}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="side-card">
            <div className="side-head">
              <h4>Category Header</h4>
              <a style={{ cursor: 'pointer' }} onClick={function () { setActiveTab('header'); }}>
                Edit <i className="fa-solid fa-chevron-right"></i>
              </a>
            </div>
            <div className="field-row">
              <label>Description</label>
              <div className={'toggle ' + (state.header.showDescription ? 'on' : '')} onClick={function () { patch('header', { showDescription: !state.header.showDescription }); }}>
                <div className="knob"></div>
              </div>
            </div>
            <div className="field-row">
              <label>Article Count</label>
              <div className={'toggle ' + (state.header.showArticleCount ? 'on' : '')} onClick={function () { patch('header', { showArticleCount: !state.header.showArticleCount }); }}>
                <div className="knob"></div>
              </div>
            </div>
          </div>

          <div className="side-card">
            <div className="side-head">
              <h4>Pagination</h4>
              <a style={{ cursor: 'pointer' }} onClick={function () { setActiveTab('filters'); }}>
                Edit <i className="fa-solid fa-chevron-right"></i>
              </a>
            </div>
            <div className="summary-line">{state.filters.paginationType} &middot; {state.filters.perPage} per page</div>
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
            {previewUrl ? (
              <>
                <div className={'preview-frame device-' + previewDevice} style={{ maxHeight: 500, overflow: 'hidden' }}>
                  <iframe
                    key={previewKey}
                    src={previewUrl}
                    title="Live category preview"
                    style={{
                      width: previewDevice === 'mobile' ? 320 : previewDevice === 'tablet' ? 600 : '100%',
                      height: 480,
                      border: '1px solid var(--border)',
                      borderRadius: 8,
                      background: '#fff',
                    }}
                  />
                </div>
                <div className="foot-note">Shows a real category page. Click Save to update it.</div>
              </>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                No matching category found yet — create one (World, Business, etc.) to see a live preview here.
              </p>
            )}
          </div>

          <div className="side-card">
            <div className="side-head"><h4>Preview</h4></div>
            <div className="preview-frame">
              <div className={'preview-header bg-' + state.header.background}>
                <h5 style={{ fontFamily: state.font.family, fontSize: TITLE_SIZES[state.font.titleSize] }}>{state.header.title}</h5>
                {subParts.length > 0 && <div className="sub">{subParts.join(' \u00b7 ')}</div>}
              </div>
              <div className="preview-wrap-flex">
                <div className={listingClass} style={listingStyle}>
                  {previewArticles.map(function (a, idx) {
                    const showTagBlock = state.listing.showTag && (
                      <div style={{ fontSize: 9, fontWeight: 800, color: 'var(--purple)', textTransform: 'uppercase', letterSpacing: '.3px' }}>
                        {state.header.title}
                      </div>
                    );
                    if (isList) {
                      return (
                        <div className="preview-card list-item" key={idx}>
                          <div className="thumb"></div>
                          <div style={{ flex: 1 }}>
                            {showTagBlock}
                            <div className="cap" style={{ fontFamily: state.font.family }}>{a.title}</div>
                            {state.listing.showExcerpt && (
                              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{a.excerpt}</div>
                            )}
                            {state.listing.showAuthor && (
                              <div style={{ fontSize: 9.5, color: 'var(--text-muted)' }}>By Staff Writer</div>
                            )}
                          </div>
                        </div>
                      );
                    }
                    let thumbClass = 'thumb';
                    if (isMasonry) thumbClass += idx % 2 === 0 ? ' tall' : ' short';
                    if (isMagazine && idx === 0) thumbClass += ' tall';
                    return (
                      <div className="preview-card" key={idx}>
                        <div className={thumbClass}></div>
                        {showTagBlock}
                        <div className="cap" style={{ fontFamily: state.font.family }}>{a.title}</div>
                        {state.listing.showExcerpt && (
                          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{a.excerpt}</div>
                        )}
                        {state.listing.showAuthor && (
                          <div style={{ fontSize: 9.5, color: 'var(--text-muted)' }}>By Staff Writer</div>
                        )}
                      </div>
                    );
                  })}
                </div>
                {hasSidebar && (
                  <div style={{ display: 'block', width: '34%', paddingTop: 12 }}>
                    {activeWidgets.length === 0 && (
                      <div className="preview-sidebar-block" style={{ opacity: 0.5 }}>
                        <div className="wtitle">No widgets enabled</div>
                      </div>
                    )}
                    {activeWidgets.map(function (w) {
                      return (
                        <div className="preview-sidebar-block" key={w.name}>
                          <div className="wtitle">{w.name}</div>
                          <div className="wline" style={{ width: '90%' }}></div>
                          <div className="wline" style={{ width: '70%' }}></div>
                          <div className="wline" style={{ width: '80%' }}></div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
              <div className="preview-note">Reflects your {state.layout} Layout &amp; Font selections.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}