'use client';

import { useState, useEffect } from 'react';
import '../../../../styles/author-page-builder.css';
import { pageBuilderApi, authorsApi } from '../../../../apis/adminApi';

const TABS = [
  { id: 'layout', label: 'Layout', icon: 'fa-solid fa-table-cells-large' },
  { id: 'bio', label: 'Author Bio', icon: 'fa-regular fa-circle-user' },
  { id: 'listing', label: 'Article Listing', icon: 'fa-solid fa-table-cells' },
  { id: 'social', label: 'Social Links', icon: 'fa-solid fa-at' },
  { id: 'stats', label: 'Stats', icon: 'fa-solid fa-hashtag' },
  { id: 'font', label: 'Font', icon: 'fa-solid fa-font' }
];

const LAYOUT_OPTIONS = [
  'Centered Bio + Grid',
  'Sidebar Bio + List',
  'Cover Banner + Bio',
  'Minimal',
  'Sidebar Bio + Grid',
  'Card Style'
];

const NAME_SIZES = { small: '13px', medium: '15px', large: '18px' };
const SOCIAL_ICONS = {
  twitter: 'fa-brands fa-x-twitter',
  linkedin: 'fa-brands fa-linkedin',
  instagram: 'fa-brands fa-instagram',
  facebook: 'fa-brands fa-facebook',
  youtube: 'fa-brands fa-youtube',
  tiktok: 'fa-brands fa-tiktok'
};
const SAMPLE_ARTICLES = [
  { title: 'New AI Chip Unveiled' },
  { title: '5G Rollout Expands' },
  { title: "Startup Raises $40M" },
  { title: 'App Update Adds Widgets' }
];
const FONT_OPTIONS = [
  { value: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif", label: 'System Default' },
  { value: "'Playfair Display',Georgia,serif", label: 'Playfair Display (Serif)' },
  { value: "Georgia,serif", label: 'Georgia (Serif)' },
  { value: "Merriweather,Georgia,serif", label: 'Merriweather (Serif)' }
];

const DEFAULT_STATE = {
  layout: 'Centered Bio + Grid',
  bio: {
    showBioText: true,
    showVerified: true,
    showJob: true,
    name: 'Sarah Smith',
    job: 'Senior Technology Editor',
    text: 'Covering AI, gadgets, and the future of computing for over 8 years.'
  },
  listing: { perRow: 3, showExcerpt: false, showTag: true },
  social: {
    links: [
      { platform: 'twitter', url: 'https://x.com/sarahsmith' },
      { platform: 'linkedin', url: 'https://linkedin.com/in/sarahsmith' },
      { platform: 'instagram', url: 'https://instagram.com/sarahsmith' }
    ]
  },
  stats: [
    { name: 'Article Count', enabled: true },
    { name: 'Joined Date', enabled: true },
    { name: 'Follower Count', enabled: false }
  ],
  font: { family: FONT_OPTIONS[0].value, label: FONT_OPTIONS[0].label, nameSize: 'medium' }
};

function LayoutPreviewBox({ id }) {
  if (id === 'Centered Bio + Grid') {
    return (
      <div className="preview-box" style={{ alignItems: 'center' }}>
        <div className="avatar-dot"></div>
        <div className="bar" style={{ width: '60%' }}></div>
        <div className="bar thin" style={{ width: '80%' }}></div>
      </div>
    );
  }
  if (id === 'Sidebar Bio + List') {
    return (
      <div className="preview-box" style={{ flexDirection: 'row', alignItems: 'center' }}>
        <div className="avatar-dot"></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
          <div className="bar" style={{ width: '90%' }}></div>
          <div className="bar thin" style={{ width: '70%' }}></div>
          <div className="bar thin" style={{ width: '80%' }}></div>
        </div>
      </div>
    );
  }
  if (id === 'Cover Banner + Bio') {
    return (
      <div className="preview-box" style={{ alignItems: 'center', padding: 0 }}>
        <div className="cover-block" style={{ width: '100%', height: 28, margin: 0, borderRadius: 0 }}></div>
        <div className="avatar-dot" style={{ marginTop: -14, border: '2px solid #fff' }}></div>
        <div className="bar thin" style={{ width: '60%' }}></div>
      </div>
    );
  }
  if (id === 'Minimal') {
    return (
      <div className="preview-box" style={{ flexDirection: 'row', alignItems: 'center' }}>
        <div className="avatar-dot"></div>
        <div className="bar" style={{ flex: 1 }}></div>
      </div>
    );
  }
  if (id === 'Sidebar Bio + Grid') {
    return (
      <div className="preview-box" style={{ flexDirection: 'row' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
          <div className="avatar-dot"></div>
          <div className="bar thin" style={{ width: 36 }}></div>
        </div>
        <div className="lp-cardrow">
          <div className="lp-card"></div>
          <div className="lp-card"></div>
          <div className="lp-card"></div>
        </div>
      </div>
    );
  }
  // Card Style
  return (
    <div className="preview-box" style={{ alignItems: 'center', border: '1px solid var(--border)' }}>
      <div className="avatar-dot"></div>
      <div className="bar thin" style={{ width: '70%' }}></div>
    </div>
  );
}

export default function AuthorPageBuilderPage() {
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
    pageBuilderApi.get('author')
      .then(function (res) {
        if (cancelled) return;
        const data = res && res.data;
        if (data && Object.keys(data).length > 0) {
          setState(Object.assign({}, DEFAULT_STATE, data));
        }
      })
      .catch(function (err) {
        if (!cancelled) setError(err.message || 'Failed to load author page settings.');
      })
      .finally(function () {
        if (!cancelled) setLoading(false);
      });

    authorsApi.list()
      .then(function (res) {
        if (cancelled) return;
        const list = res && res.data;
        const first = (list || []).find(function (a) { return a.slug; });
        if (first) {
          setPreviewUrl('/author/' + first.slug);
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

  function updateSocialLink(i, field, value) {
    setState(function (prev) {
      const links = prev.social.links.map(function (l, idx) {
        return idx === i ? Object.assign({}, l, { [field]: value }) : l;
      });
      return Object.assign({}, prev, { social: { links: links } });
    });
  }

  function deleteSocialLink(i) {
    setState(function (prev) {
      const links = prev.social.links.filter(function (_, idx) { return idx !== i; });
      return Object.assign({}, prev, { social: { links: links } });
    });
  }

  function addSocialLink() {
    setState(function (prev) {
      return Object.assign({}, prev, { social: { links: [...prev.social.links, { platform: 'twitter', url: '' }] } });
    });
  }

  function toggleStat(i) {
    setState(function (prev) {
      const stats = prev.stats.map(function (s, idx) {
        return idx === i ? Object.assign({}, s, { enabled: !s.enabled }) : s;
      });
      return Object.assign({}, prev, { stats: stats });
    });
  }

  function handleSaveClick() {
    setSaving(true);
    setError('');
    pageBuilderApi.save('author', state)
      .then(function () {
        setSaved(true);
        setPreviewKey(function (k) { return k + 1; });
        setTimeout(function () { setSaved(false); }, 1400);
      })
      .catch(function (err) {
        setError(err.message || 'Failed to save author page settings.');
      })
      .finally(function () {
        setSaving(false);
      });
  }

  function handleReset() {
    setState(DEFAULT_STATE);
    setActiveTab('layout');
  }

  // ---- Derived preview values (mirrors renderPreview() from the original) ----
  const leftAligned = ['Sidebar Bio + List', 'Sidebar Bio + Grid', 'Minimal'].indexOf(state.layout) !== -1;
  const hasCover = state.layout === 'Cover Banner + Bio';
  const hasSidebar = state.layout === 'Sidebar Bio + Grid';
  const isList = state.layout === 'Sidebar Bio + List';
  const isCard = state.layout === 'Card Style';

  let count = hasSidebar ? 3 : (state.listing.perRow === 4 ? 4 : 2);
  if (state.layout === 'Minimal') count = 0;
  const previewArticles = SAMPLE_ARTICLES.slice(0, count || 2);

  const statParts = [];
  state.stats.forEach(function (s) {
    if (!s.enabled) return;
    if (s.name === 'Article Count') statParts.push('142 Articles');
    if (s.name === 'Joined Date') statParts.push('Joined 2019');
    if (s.name === 'Follower Count') statParts.push('8.2K Followers');
  });

  if (loading) {
    return (
      <div className="author-page-builder">
        <div className="page-head">
          <div>
            <h1>Author Page Builder</h1>
            <p>Loading your saved author page settings…</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="author-page-builder">
      <div className="page-head">
        <div>
          <h1>Author Page Builder</h1>
          <p>Design the public author profile page (e.g. /author/sarah-smith). Applies to every author.</p>
          {error && <p style={{ color: '#dc2626', marginTop: 4 }}>{error}</p>}
        </div>
        <div className="head-actions">
          <button className="btn btn-outline" onClick={handleReset}>
            <i className="fa-solid fa-rotate-left"></i>Reset to Default
          </button>
          <button className="btn btn-primary" onClick={handleSaveClick} disabled={saving}>
            <i className={'fa-solid ' + (saved ? 'fa-check' : 'fa-floppy-disk')}></i>
            {saving ? 'Saving…' : saved ? 'Saved!' : 'Save Author Page'}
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
              <h3>Author Page Layout</h3>
              <p className="hint">Choose how the bio and article list are arranged.</p>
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
            </div>
          )}

          {activeTab === 'bio' && (
            <div className="tab-panel active">
              <h3>Author Bio</h3>
              <p className="hint">Control what appears in the author's profile section.</p>
              <div className="field-row">
                <label><i className="fa-solid fa-align-left"></i>Bio Text</label>
                <div className={'toggle ' + (state.bio.showBioText ? 'on' : '')} onClick={function () { patch('bio', { showBioText: !state.bio.showBioText }); }}>
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-badge-check"></i>Verified Badge</label>
                <div className={'toggle ' + (state.bio.showVerified ? 'on' : '')} onClick={function () { patch('bio', { showVerified: !state.bio.showVerified }); }}>
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-briefcase"></i>Job Title</label>
                <div className={'toggle ' + (state.bio.showJob ? 'on' : '')} onClick={function () { patch('bio', { showJob: !state.bio.showJob }); }}>
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-block" style={{ marginTop: 18 }}>
                <label>Example name</label>
                <input
                  type="text"
                  className="text-input"
                  value={state.bio.name}
                  onChange={function (e) { patch('bio', { name: e.target.value }); }}
                />
              </div>
              <div className="field-block">
                <label>Example job title</label>
                <input
                  type="text"
                  className="text-input"
                  value={state.bio.job}
                  onChange={function (e) { patch('bio', { job: e.target.value }); }}
                />
              </div>
              <div className="field-block">
                <label>Example bio text</label>
                <textarea
                  className="text-input"
                  value={state.bio.text}
                  onChange={function (e) { patch('bio', { text: e.target.value }); }}
                ></textarea>
              </div>
            </div>
          )}

          {activeTab === 'listing' && (
            <div className="tab-panel active">
              <h3>Article Listing</h3>
              <p className="hint">Control how the author's articles are displayed on the page.</p>
              <div className="field-block">
                <label>Articles per row</label>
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
                <label><i className="fa-solid fa-tag"></i>Show category tag</label>
                <div className={'toggle ' + (state.listing.showTag ? 'on' : '')} onClick={function () { patch('listing', { showTag: !state.listing.showTag }); }}>
                  <div className="knob"></div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'social' && (
            <div className="tab-panel active">
              <h3>Social Links</h3>
              <p className="hint">Add the platforms shown on the author's profile.</p>
              <div id="socialEditor">
                {state.social.links.map(function (l, i) {
                  return (
                    <div className="social-row" key={i}>
                      <select
                        value={l.platform}
                        onChange={function (e) { updateSocialLink(i, 'platform', e.target.value); }}
                      >
                        {Object.keys(SOCIAL_ICONS).map(function (p) {
                          return <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>;
                        })}
                      </select>
                      <input
                        type="text"
                        placeholder="https://..."
                        value={l.url}
                        onChange={function (e) { updateSocialLink(i, 'url', e.target.value); }}
                      />
                      <button className="del-btn" onClick={function () { deleteSocialLink(i); }}>
                        <i className="fa-solid fa-trash-can"></i>
                      </button>
                    </div>
                  );
                })}
              </div>
              <button className="add-link-btn" onClick={addSocialLink}>
                <i className="fa-solid fa-plus"></i> Add social link
              </button>
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="tab-panel active">
              <h3>Author Stats</h3>
              <p className="hint">Choose which stats appear below the author's bio.</p>
              <div id="statsEditor">
                {state.stats.map(function (s, i) {
                  return (
                    <div className="stat-row" key={s.name}>
                      <i className="fa-solid fa-grip-vertical grip"></i>
                      <span>{s.name}</span>
                      <div className={'toggle ' + (s.enabled ? 'on' : '')} onClick={function () { toggleStat(i); }}>
                        <div className="knob"></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'font' && (
            <div className="tab-panel active">
              <h3>Author Page Font</h3>
              <p className="hint">Set the typeface used for the author name and headlines.</p>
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
                <label>Name size</label>
                <div className="size-group">
                  {['small', 'medium', 'large'].map(function (sz) {
                    return (
                      <div
                        key={sz}
                        className={'size-btn ' + (state.font.nameSize === sz ? 'active' : '')}
                        onClick={function () { patch('font', { nameSize: sz }); }}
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
              <h4>Author Bio</h4>
              <a style={{ cursor: 'pointer' }} onClick={function () { setActiveTab('bio'); }}>
                Edit <i className="fa-solid fa-chevron-right"></i>
              </a>
            </div>
            <div className="field-row">
              <label>Bio Text</label>
              <div className={'toggle ' + (state.bio.showBioText ? 'on' : '')} onClick={function () { patch('bio', { showBioText: !state.bio.showBioText }); }}>
                <div className="knob"></div>
              </div>
            </div>
            <div className="field-row">
              <label>Verified Badge</label>
              <div className={'toggle ' + (state.bio.showVerified ? 'on' : '')} onClick={function () { patch('bio', { showVerified: !state.bio.showVerified }); }}>
                <div className="knob"></div>
              </div>
            </div>
          </div>

          <div className="side-card">
            <div className="side-head">
              <h4>Social Links</h4>
              <a style={{ cursor: 'pointer' }} onClick={function () { setActiveTab('social'); }}>
                Edit <i className="fa-solid fa-chevron-right"></i>
              </a>
            </div>
            <div className="social-chip-row">
              {state.social.links.length === 0 && (
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>No links added</div>
              )}
              {state.social.links.map(function (l, i) {
                return (
                  <div className="social-chip" key={i}>
                    <i className={SOCIAL_ICONS[l.platform] || 'fa-solid fa-link'}></i>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="side-card">
            <div className="side-head"><h4><i className="fa-solid fa-eye"></i>Live Preview</h4>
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
                    title="Live author preview"
                    style={{
                      width: previewDevice === 'mobile' ? 320 : previewDevice === 'tablet' ? 600 : '100%',
                      height: 480,
                      border: '1px solid var(--border)',
                      borderRadius: 8,
                      background: '#fff',
                    }}
                  />
                </div>
                <div className="foot-note">Shows a real author profile page. Click Save to update it.</div>
              </>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                No authors with a slug yet — add one in Authors to see a live preview here.
              </p>
            )}
          </div>

          <div className="side-card">
            <div className="side-head"><h4>Preview</h4></div>
            <div className="preview-frame">
              <div className="preview-cover" style={{ height: hasCover ? 44 : 0 }}></div>
              <div className={'preview-body ' + (leftAligned ? 'align-left' : '')}>
                <div className="preview-toprow">
                  <div className="preview-avatar"></div>
                  <div>
                    <div className="preview-name" style={{ fontFamily: state.font.family, fontSize: NAME_SIZES[state.font.nameSize] }}>
                      {state.bio.name + ' '}
                      {state.bio.showVerified && (
                        <span className="verify"><i className="fa-solid fa-circle-check"></i></span>
                      )}
                    </div>
                    {state.bio.showJob && <div className="preview-title">{state.bio.job}</div>}
                  </div>
                </div>
                {state.bio.showBioText && <div className="preview-bio">{state.bio.text}</div>}
                {statParts.length > 0 && <div className="preview-stats">{statParts.join('  \u00b7  ')}</div>}

                <div className={'preview-cardswrap ' + (hasSidebar ? 'sidebar-mode' : '')}>
                  {hasSidebar && (
                    <div className="preview-sidebar-col">
                      <div className="sblock">
                        <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#d8d9e4', margin: '0 auto 8px' }}></div>
                        <div className="wl" style={{ width: '70%', margin: '0 auto 5px' }}></div>
                        <div className="wl" style={{ width: '50%', margin: '0 auto' }}></div>
                      </div>
                    </div>
                  )}
                  <div
                    className={'preview-main-col ' + (!isList && !hasSidebar && count > 0 ? 'grid-mode' : '')}
                    style={hasSidebar ? { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 } : {}}
                  >
                    {count > 0 && isList && previewArticles.map(function (a, i) {
                      return (
                        <div className="article-card list-item" key={i}>
                          <div className="thumb"></div>
                          <div>
                            {state.listing.showTag && (
                              <div style={{ fontSize: 9, fontWeight: 800, color: 'var(--purple)', textTransform: 'uppercase' }}>Technology</div>
                            )}
                            <div className="cap" style={{ fontFamily: state.font.family }}>{a.title}</div>
                          </div>
                        </div>
                      );
                    })}
                    {count > 0 && !isList && previewArticles.map(function (a, i) {
                      return (
                        <div className={'article-card ' + (isCard ? 'card-style' : '')} key={i}>
                          <div className="thumb"></div>
                          {state.listing.showTag && (
                            <div style={{ fontSize: 9, fontWeight: 800, color: 'var(--purple)', textTransform: 'uppercase' }}>Technology</div>
                          )}
                          <div className="cap" style={{ fontFamily: state.font.family }}>{a.title}</div>
                          {state.listing.showExcerpt && (
                            <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Read the latest update.</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
            <div className="preview-note">Reflects your {state.layout} Layout &amp; Font selections.</div>
          </div>
        </div>
      </div>
    </div>
  );
}