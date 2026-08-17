'use client';

import { useState, useEffect } from 'react';
import { useData } from '../../../../context/DataContext';
import { useToast } from '../../../../context/ToastContext';
import { homepageApi } from '../../../../apis/adminApi';
import '../../../../styles/homepage-builder.css';

// ─── Templates ────────────────────────────────────────────────────────────
const TEMPLATES = [
  {
    id: 'newspaperEditorial',
    name: 'Newspaper Editorial',
    description: '3-column newspaper layout: left sidebar + center editorial + right sidebar. Matches your original site design.',
    thumbClass: 'hpb-thumb-newspaper',
    badgeClass: 'hpb-template-badge',
    badgeColor: '#f59e0b',
    badge: 'Template 1',
  },
  {
    id: 'modernMagazine',
    name: 'Modern Magazine',
    description: 'Large hero, top stories grid, latest news, editor\u2019s picks, category grid & sidebar.',
    thumbClass: 'hpb-thumb-magazine',
    badgeColor: '#2563eb',
    badge: 'Template 2',
  },
  {
    id: 'darkNews',
    name: 'Dark News',
    description: 'Bold dark theme with hero, featured stories, most read, editor\u2019s choice, category blocks & long-form.',
    thumbClass: 'hpb-thumb-dark',
    badgeColor: '#0f172a',
    badge: 'Template 3',
  },
  {
    id: 'masonryEditorial',
    name: 'Masonry Editorial Layout',
    description: 'Hero masonry + editor\u2019s picks + latest news with sidebar + masonry grid + category grid + trending.',
    thumbClass: 'hpb-thumb-masonry',
    badgeColor: '#db2777',
    badge: 'Template 4',
  },
];

function defaultNewspaperData(categories) {
  const cats = (categories || []).slice(0, 3);
  return {
    showTopStories: true,
    topStoriesTitle: 'FEATURED STORIES',
    topStoriesCount: 4,

    showLeftSidebar: true,
    leftSidebarTitle: 'MORE STORIES',
    leftSidebarCount: 4,

    heroCategory: cats[0] ? cats[0].name : '',
    showCenterHero: true,

    centerSections: cats.length
      ? cats.map(function (c) { return { category: c.name, count: 3, visible: true }; })
      : [{ category: '', count: 3, visible: true }],

    showRightSidebar: true,
    rightSidebarTitle: 'TRENDING NOW',
    rightSidebarCount: 5,
  };
}

function defaultDarkNewsData(categories) {
  const cats = (categories || []).slice(0, 3).map(function (c) { return c.name; });
  const fallback = ['World', 'Business', 'Technology'];
  const catNames = cats.length ? cats : fallback;
  return {
    heroEnabled: true,
    heroCategory: catNames[0] || 'TECHNOLOGY',
    heroHeadline: '',
    heroDescription: '',

    showTrendingWidget: true,
    trendingTitle: 'Trending Now',
    trendingCount: 5,
    showNewsletterWidget: true,

    featuredStoriesEnabled: true,
    featuredStoriesTitle: 'Featured Stories',
    featuredStoriesCount: 4,

    latestNewsEnabled: true,
    latestNewsTitle: 'Latest News',
    latestNewsLimit: 6,

    mostReadEnabled: true,
    mostReadTitle: 'Most Read',
    mostReadCount: 5,

    editorsChoiceEnabled: true,
    editorsChoiceTitle: 'Editor\u2019s Choice',
    editorsChoiceCount: 4,

    categoryBlocksEnabled: true,
    categoryBlocks: catNames.map(function (name) {
      return { category: name, count: 2 };
    }),

    latestGridEnabled: true,
    latestGridTitle: 'Latest Articles',
    latestGridColumns: 3,
    latestGridLimit: 6,

    newsletterEnabled: true,
    newsletterHeading: 'Stay ahead of the story',
    newsletterSubheading: 'Subscribe for the headlines that matter.',
  };
}

function defaultMasonryData(categories) {
  const cats = (categories || []).slice(0, 4).map(function (c) { return c.name; });
  const fallback = ['World', 'Business', 'Technology', 'Sports'];
  const catNames = cats.length ? cats : fallback;
  return {
    heroEnabled: true,
    heroCategory: catNames[0] || 'WORLD',
    heroHeadline: '',
    heroDescription: '',
    heroMasonryCount: 5,

    editorsPicksEnabled: true,
    editorsPicksTitle: 'Editor\u2019s Picks',
    editorsPicksCount: 3,

    latestNewsEnabled: true,
    latestNewsTitle: 'Latest News',
    latestNewsLimit: 6,
    showTrendingWidget: true,
    trendingTitle: 'Trending Stories',
    trendingCount: 5,

    moreNewsEnabled: true,
    moreNewsTitle: 'More News',
    moreNewsLimit: 6,

    categoryGridEnabled: true,
    categoryGridCategories: catNames.map(function (name) {
      return { category: name, count: 3 };
    }),

    trendingStoriesEnabled: true,
    trendingStoriesTitle: 'Trending Stories',
    trendingStoriesCount: 6,

    newsletterEnabled: true,
    newsletterHeading: 'Never miss a story',
    newsletterSubheading: 'Get curated headlines delivered to your inbox.',

    featuredAuthorsEnabled: true,
    featuredAuthorsTitle: 'Featured Authors',
  };
}

function defaultModernMagazineData(categories) {
  const cats = (categories || []).slice(0, 4).map(function (c) { return c.name; });
  const fallback = ['Business', 'Technology', 'Politics', 'Lifestyle'];
  const catNames = cats.length ? cats : fallback;
  return {
    heroEnabled: true,
    heroCategory: catNames[0] || 'BUSINESS',
    heroHeadline: '',
    heroDescription: '',

    topStoriesEnabled: true,
    topStoriesTitle: 'Top Stories',
    topStoriesCount: 4,

    showTrendingWidget: true,
    trendingTitle: 'Trending Now',
    trendingCount: 5,
    showPopularWidget: true,
    popularTitle: 'Popular Articles',
    popularCount: 5,
    showNewsletterWidget: true,

    latestNewsEnabled: true,
    latestNewsTitle: 'Latest News',
    latestNewsLimit: 8,

    editorsPicksEnabled: true,
    editorsPicksTitle: 'Editor\u2019s Picks',

    categoryGridEnabled: true,
    categoryGridCategories: catNames.map(function (name) {
      return { category: name, count: 4 };
    }),

    latestGridEnabled: true,
    latestGridTitle: 'Latest Articles',
    latestGridColumns: 3,
    latestGridLimit: 9,

    newsletterEnabled: true,
    newsletterHeading: 'Stay ahead of the story',
    newsletterSubheading: 'Get the headlines that matter, every morning.',
  };
}

function emptyBlockFor(templateId, categories) {
  if (templateId === 'newspaperEditorial') {
    return { id: 'block-1', type: 'newspaperEditorial', data: defaultNewspaperData(categories) };
  }
  if (templateId === 'modernMagazine') {
    return { id: 'block-1', type: 'modernMagazine', data: defaultModernMagazineData(categories) };
  }
  if (templateId === 'darkNews') {
    return { id: 'block-1', type: 'darkNews', data: defaultDarkNewsData(categories) };
  }
  if (templateId === 'masonryEditorial') {
    return { id: 'block-1', type: 'masonryEditorial', data: defaultMasonryData(categories) };
  }
  return { id: 'block-1', type: templateId, data: {} };
}

function TemplateThumb({ template }) {
  return (
    <div className={'hpb-template-thumb ' + template.thumbClass}>
      <span className="hpb-template-badge" style={{ background: template.badgeColor }}>{template.badge}</span>
      <div className="hpb-thumb-bar wide"></div>
      <div className="hpb-thumb-row">
        <div className="hpb-thumb-bar"></div>
        <div className="hpb-thumb-bar"></div>
        <div className="hpb-thumb-bar"></div>
      </div>
    </div>
  );
}

export default function HomepageBuilderPage() {
  const { categories } = useData();
  const { showToast } = useToast();

  const [selectedTemplate, setSelectedTemplate] = useState('newspaperEditorial');
  const [block, setBlock] = useState(function () { return emptyBlockFor('newspaperEditorial', categories); });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [previewMode, setPreviewMode] = useState('desktop');
  const [previewKey, setPreviewKey] = useState(0);

  useEffect(function () {
    let cancelled = false;
    homepageApi.get()
      .then(function (res) {
        if (cancelled) return;
        const data = res && res.data;
        if (data && Array.isArray(data.blocks) && data.blocks.length > 0) {
          const b = data.blocks[0];
          setSelectedTemplate(b.type);
          setBlock(b);
        }
      })
      .catch(function () {})
      .finally(function () {
        if (!cancelled) setLoading(false);
      });
    return function () { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSelectTemplate(templateId) {
    if (templateId === selectedTemplate) return;
    if (!confirm('Switch homepage template? Your current block settings for this page will be replaced.')) return;
    setSelectedTemplate(templateId);
    setBlock(emptyBlockFor(templateId, categories));
  }

  function updateData(patch) {
    setBlock(function (prev) {
      return Object.assign({}, prev, { data: Object.assign({}, prev.data, patch) });
    });
  }

  function updateCenterSection(index, patch) {
    setBlock(function (prev) {
      const sections = (prev.data.centerSections || []).map(function (s, i) {
        return i === index ? Object.assign({}, s, patch) : s;
      });
      return Object.assign({}, prev, { data: Object.assign({}, prev.data, { centerSections: sections }) });
    });
  }

  function addCenterSection() {
    setBlock(function (prev) {
      const sections = (prev.data.centerSections || []).concat([{ category: '', count: 3, visible: true }]);
      return Object.assign({}, prev, { data: Object.assign({}, prev.data, { centerSections: sections }) });
    });
  }

  function removeCenterSection(index) {
    setBlock(function (prev) {
      const sections = (prev.data.centerSections || []).filter(function (_, i) { return i !== index; });
      return Object.assign({}, prev, { data: Object.assign({}, prev.data, { centerSections: sections }) });
    });
  }

  function updateCategoryGridEntry(index, patch) {
    setBlock(function (prev) {
      const entries = (prev.data.categoryGridCategories || []).map(function (c, i) {
        return i === index ? Object.assign({}, c, patch) : c;
      });
      return Object.assign({}, prev, { data: Object.assign({}, prev.data, { categoryGridCategories: entries }) });
    });
  }

  function addCategoryGridEntry() {
    setBlock(function (prev) {
      const entries = (prev.data.categoryGridCategories || []).concat([{ category: '', count: 4 }]);
      return Object.assign({}, prev, { data: Object.assign({}, prev.data, { categoryGridCategories: entries }) });
    });
  }

  function removeCategoryGridEntry(index) {
    setBlock(function (prev) {
      const entries = (prev.data.categoryGridCategories || []).filter(function (_, i) { return i !== index; });
      return Object.assign({}, prev, { data: Object.assign({}, prev.data, { categoryGridCategories: entries }) });
    });
  }

  function updateCategoryBlockEntry(index, patch) {
    setBlock(function (prev) {
      const entries = (prev.data.categoryBlocks || []).map(function (c, i) {
        return i === index ? Object.assign({}, c, patch) : c;
      });
      return Object.assign({}, prev, { data: Object.assign({}, prev.data, { categoryBlocks: entries }) });
    });
  }

  function addCategoryBlockEntry() {
    setBlock(function (prev) {
      const entries = (prev.data.categoryBlocks || []).concat([{ category: '', count: 2 }]);
      return Object.assign({}, prev, { data: Object.assign({}, prev.data, { categoryBlocks: entries }) });
    });
  }

  function removeCategoryBlockEntry(index) {
    setBlock(function (prev) {
      const entries = (prev.data.categoryBlocks || []).filter(function (_, i) { return i !== index; });
      return Object.assign({}, prev, { data: Object.assign({}, prev.data, { categoryBlocks: entries }) });
    });
  }

  function handleSave() {
    setSaving(true);
    homepageApi.save({ blocks: [block], hpSections: [], hpSettings: {} })
      .then(function () {
        showToast('Homepage saved!', 'success');
        setPreviewKey(function (k) { return k + 1; });
      })
      .catch(function (err) {
        showToast(err.message || 'Failed to save homepage.', 'error');
      })
      .finally(function () {
        setSaving(false);
      });
  }

  function handleReset() {
    if (!confirm('Reset this template to its default settings?')) return;
    setBlock(emptyBlockFor(selectedTemplate, categories));
    showToast('Reset to default settings (not yet saved).', 'info');
  }

  if (loading) {
    return (
      <div className="page active hpb-wrap">
        <p style={{ color: 'var(--muted)' }}>Loading your saved homepage&hellip;</p>
      </div>
    );
  }

  const data = block.data || {};
  const isNewspaper = selectedTemplate === 'newspaperEditorial';
  const isModernMagazine = selectedTemplate === 'modernMagazine';
  const isDarkNews = selectedTemplate === 'darkNews';
  const isMasonry = selectedTemplate === 'masonryEditorial';
  const activeTemplate = TEMPLATES.find(function (t) { return t.id === selectedTemplate; });

  return (
    <div className="page active hpb-wrap">
      <div className="hpb-header">
        <div className="hpb-header-left">
          <div className="hpb-header-icon"><i className="fa-solid fa-table-cells-large"></i></div>
          <div>
            <h2 className="hpb-header-title">Homepage Builder</h2>
            <p className="hpb-header-sub">Pick a template to design your homepage layout &mdash; no code required.</p>
          </div>
        </div>
        <div className="hpb-header-actions">
          <button className="hpb-btn" onClick={handleReset}>
            <i className="fa-solid fa-rotate-left"></i> Reset to Default
          </button>
          <button className="hpb-btn hpb-btn-primary" onClick={handleSave} disabled={saving}>
            <i className="fa-solid fa-floppy-disk"></i> {saving ? 'Saving\u2026' : 'Save Page'}
          </button>
        </div>
      </div>

      <div className="hpb-card">
        <div className="hpb-card-head">
          <div>
            <h3 className="hpb-card-title">Select Homepage Template</h3>
            <p className="hpb-card-sub">Choose a starting layout &mdash; every section stays fully customizable afterward.</p>
          </div>
        </div>
        <div className="hpb-card-body">
          <div className="hpb-template-grid">
            {TEMPLATES.map(function (t) {
              const active = t.id === selectedTemplate;
              return (
                <button
                  key={t.id}
                  type="button"
                  className={'hpb-template-card' + (active ? ' active' : '')}
                  onClick={function () { handleSelectTemplate(t.id); }}
                  title={t.description}
                >
                  <div style={{ position: 'relative' }}>
                    <TemplateThumb template={t} />
                    {active && <span className="hpb-template-check"><i className="fa-solid fa-check"></i></span>}
                  </div>
                  <p className="hpb-template-name">{t.name}</p>
                  <p className="hpb-template-desc">{t.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {isNewspaper ? (
        <>
          <div className="hpb-card">
            <div className="hpb-card-head">
              <div>
                <h3 className="hpb-card-title">Newspaper Editorial Layout settings</h3>
                <p className="hpb-card-sub">3-column newspaper layout: sticky left sidebar + center editorial + right sidebar</p>
              </div>
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Top Stories Grid</p>
              <div className="hpb-toggle-row">
                <span>Show Top Stories</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={data.showTopStories !== false}
                    onChange={function (e) { updateData({ showTopStories: e.target.checked }); }}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.showTopStories !== false && (
                <>
                  <div className="hpb-input-block">
                    <label>Section Title</label>
                    <input
                      type="text"
                      value={data.topStoriesTitle || ''}
                      onChange={function (e) { updateData({ topStoriesTitle: e.target.value }); }}
                    />
                  </div>
                  <div className="hpb-input-block">
                    <label>Number of stories: {data.topStoriesCount || 4}</label>
                    <input
                      type="range"
                      min="2"
                      max="6"
                      value={data.topStoriesCount || 4}
                      onChange={function (e) { updateData({ topStoriesCount: parseInt(e.target.value, 10) }); }}
                    />
                  </div>
                </>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Left Sidebar Blocks</p>
              <div className="hpb-toggle-row">
                <span>Show Left Sidebar</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={data.showLeftSidebar !== false}
                    onChange={function (e) { updateData({ showLeftSidebar: e.target.checked }); }}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.showLeftSidebar !== false && (
                <>
                  <div className="hpb-input-block">
                    <label>Section Title</label>
                    <input
                      type="text"
                      value={data.leftSidebarTitle || ''}
                      onChange={function (e) { updateData({ leftSidebarTitle: e.target.value }); }}
                    />
                  </div>
                  <div className="hpb-input-block">
                    <label>Number of stories: {data.leftSidebarCount || 4}</label>
                    <input
                      type="range"
                      min="2"
                      max="8"
                      value={data.leftSidebarCount || 4}
                      onChange={function (e) { updateData({ leftSidebarCount: parseInt(e.target.value, 10) }); }}
                    />
                  </div>
                </>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Center Column &mdash; Hero</p>
              <div className="hpb-toggle-row">
                <span>Show Center Hero</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={data.showCenterHero !== false}
                    onChange={function (e) { updateData({ showCenterHero: e.target.checked }); }}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Center Column &mdash; Category Sections</p>
              {(data.centerSections || []).map(function (s, i) {
                return (
                  <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 10 }}>
                    <select
                      style={{ flex: 1, height: 36, borderRadius: 8, border: '1px solid var(--border)', padding: '0 10px', fontSize: '0.82rem' }}
                      value={s.category}
                      onChange={function (e) { updateCenterSection(i, { category: e.target.value }); }}
                    >
                      <option value="">Select category&hellip;</option>
                      {categories.map(function (c) {
                        return <option key={c.id} value={c.name}>{c.name}</option>;
                      })}
                    </select>
                    <input
                      type="number"
                      min="1"
                      max="6"
                      style={{ width: 60, height: 36, borderRadius: 8, border: '1px solid var(--border)', textAlign: 'center' }}
                      value={s.count}
                      onChange={function (e) { updateCenterSection(i, { count: parseInt(e.target.value, 10) || 1 }); }}
                    />
                    <label className="toggle-switch" style={{ margin: 0 }}>
                      <input
                        type="checkbox"
                        checked={s.visible !== false}
                        onChange={function (e) { updateCenterSection(i, { visible: e.target.checked }); }}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                    <button type="button" className="btn-icon del" onClick={function () { removeCenterSection(i); }}>
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                );
              })}
              <button type="button" className="hpb-btn" onClick={addCenterSection}>
                <i className="fa-solid fa-plus"></i> Add Category Section
              </button>
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Right Sidebar Blocks</p>
              <div className="hpb-toggle-row">
                <span>Show Right Sidebar</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={data.showRightSidebar !== false}
                    onChange={function (e) { updateData({ showRightSidebar: e.target.checked }); }}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.showRightSidebar !== false && (
                <>
                  <div className="hpb-input-block">
                    <label>Section Title</label>
                    <input
                      type="text"
                      value={data.rightSidebarTitle || ''}
                      onChange={function (e) { updateData({ rightSidebarTitle: e.target.value }); }}
                    />
                  </div>
                  <div className="hpb-input-block">
                    <label>Number of items: {data.rightSidebarCount || 5}</label>
                    <input
                      type="range"
                      min="2"
                      max="8"
                      value={data.rightSidebarCount || 5}
                      onChange={function (e) { updateData({ rightSidebarCount: parseInt(e.target.value, 10) }); }}
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          <LivePreviewCard previewMode={previewMode} setPreviewMode={setPreviewMode} previewKey={previewKey} />
        </>
      ) : isModernMagazine ? (
        <>
          <div className="hpb-card">
            <div className="hpb-card-head">
              <div>
                <h3 className="hpb-card-title">Modern Magazine Layout settings</h3>
                <p className="hpb-card-sub">Full Template 2 homepage: 75/25 layout, hero, top stories, sidebar, latest news, editor&apos;s picks, category grid &amp; more</p>
              </div>
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Hero Section</p>
              <div className="hpb-toggle-row">
                <span>Show Hero</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={data.heroEnabled !== false}
                    onChange={function (e) { updateData({ heroEnabled: e.target.checked }); }}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.heroEnabled !== false && (
                <>
                  <div className="hpb-input-block">
                    <label>Category Label</label>
                    <input
                      type="text"
                      value={data.heroCategory || ''}
                      onChange={function (e) { updateData({ heroCategory: e.target.value }); }}
                    />
                  </div>
                  <div className="hpb-input-block">
                    <label>Headline (leave blank to use latest article)</label>
                    <input
                      type="text"
                      value={data.heroHeadline || ''}
                      placeholder="Auto: uses most recent article"
                      onChange={function (e) { updateData({ heroHeadline: e.target.value }); }}
                    />
                  </div>
                </>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Top Stories</p>
              <div className="hpb-toggle-row">
                <span>Show Top Stories</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={data.topStoriesEnabled !== false}
                    onChange={function (e) { updateData({ topStoriesEnabled: e.target.checked }); }}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.topStoriesEnabled !== false && (
                <>
                  <div className="hpb-input-block">
                    <label>Section Title</label>
                    <input
                      type="text"
                      value={data.topStoriesTitle || ''}
                      onChange={function (e) { updateData({ topStoriesTitle: e.target.value }); }}
                    />
                  </div>
                  <div className="hpb-input-block">
                    <label>Number of stories: {data.topStoriesCount || 4}</label>
                    <input
                      type="range"
                      min="2"
                      max="6"
                      value={data.topStoriesCount || 4}
                      onChange={function (e) { updateData({ topStoriesCount: parseInt(e.target.value, 10) }); }}
                    />
                  </div>
                </>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Right Sidebar Widgets</p>
              <div className="hpb-toggle-row">
                <span>Trending Now widget</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={data.showTrendingWidget !== false}
                    onChange={function (e) { updateData({ showTrendingWidget: e.target.checked }); }}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="hpb-toggle-row">
                <span>Popular Articles widget</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={data.showPopularWidget !== false}
                    onChange={function (e) { updateData({ showPopularWidget: e.target.checked }); }}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="hpb-toggle-row">
                <span>Newsletter widget</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={data.showNewsletterWidget !== false}
                    onChange={function (e) { updateData({ showNewsletterWidget: e.target.checked }); }}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Latest News</p>
              <div className="hpb-toggle-row">
                <span>Show Latest News</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={data.latestNewsEnabled !== false}
                    onChange={function (e) { updateData({ latestNewsEnabled: e.target.checked }); }}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.latestNewsEnabled !== false && (
                <div className="hpb-input-block">
                  <label>Number of articles: {data.latestNewsLimit || 8}</label>
                  <input
                    type="range"
                    min="4"
                    max="12"
                    value={data.latestNewsLimit || 8}
                    onChange={function (e) { updateData({ latestNewsLimit: parseInt(e.target.value, 10) }); }}
                  />
                </div>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Editor&apos;s Picks</p>
              <div className="hpb-toggle-row">
                <span>Show Editor&apos;s Picks</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={data.editorsPicksEnabled !== false}
                    onChange={function (e) { updateData({ editorsPicksEnabled: e.target.checked }); }}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Category Grid</p>
              <div className="hpb-toggle-row">
                <span>Show Category Grid</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={data.categoryGridEnabled !== false}
                    onChange={function (e) { updateData({ categoryGridEnabled: e.target.checked }); }}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.categoryGridEnabled !== false && (
                <>
                  {(data.categoryGridCategories || []).map(function (c, i) {
                    return (
                      <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 10 }}>
                        <select
                          style={{ flex: 1, height: 36, borderRadius: 8, border: '1px solid var(--border)', padding: '0 10px', fontSize: '0.82rem' }}
                          value={c.category}
                          onChange={function (e) { updateCategoryGridEntry(i, { category: e.target.value }); }}
                        >
                          <option value="">Select category&hellip;</option>
                          {categories.map(function (cat) {
                            return <option key={cat.id} value={cat.name}>{cat.name}</option>;
                          })}
                        </select>
                        <input
                          type="number"
                          min="1"
                          max="6"
                          style={{ width: 60, height: 36, borderRadius: 8, border: '1px solid var(--border)', textAlign: 'center' }}
                          value={c.count}
                          onChange={function (e) { updateCategoryGridEntry(i, { count: parseInt(e.target.value, 10) || 1 }); }}
                        />
                        <button type="button" className="btn-icon del" onClick={function () { removeCategoryGridEntry(i); }}>
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    );
                  })}
                  <button type="button" className="hpb-btn" onClick={addCategoryGridEntry}>
                    <i className="fa-solid fa-plus"></i> Add Category
                  </button>
                </>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Latest Articles Grid</p>
              <div className="hpb-toggle-row">
                <span>Show Latest Articles Grid</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={data.latestGridEnabled !== false}
                    onChange={function (e) { updateData({ latestGridEnabled: e.target.checked }); }}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.latestGridEnabled !== false && (
                <>
                  <div className="hpb-input-block">
                    <label>Section Title</label>
                    <input
                      type="text"
                      value={data.latestGridTitle || ''}
                      onChange={function (e) { updateData({ latestGridTitle: e.target.value }); }}
                    />
                  </div>
                  <div className="hpb-input-block">
                    <label>Number of articles: {data.latestGridLimit || 9}</label>
                    <input
                      type="range"
                      min="3"
                      max="12"
                      value={data.latestGridLimit || 9}
                      onChange={function (e) { updateData({ latestGridLimit: parseInt(e.target.value, 10) }); }}
                    />
                  </div>
                </>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Newsletter</p>
              <div className="hpb-toggle-row">
                <span>Show Newsletter Section</span>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={data.newsletterEnabled !== false}
                    onChange={function (e) { updateData({ newsletterEnabled: e.target.checked }); }}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.newsletterEnabled !== false && (
                <>
                  <div className="hpb-input-block">
                    <label>Heading</label>
                    <input
                      type="text"
                      value={data.newsletterHeading || ''}
                      onChange={function (e) { updateData({ newsletterHeading: e.target.value }); }}
                    />
                  </div>
                  <div className="hpb-input-block">
                    <label>Subheading</label>
                    <input
                      type="text"
                      value={data.newsletterSubheading || ''}
                      onChange={function (e) { updateData({ newsletterSubheading: e.target.value }); }}
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          <LivePreviewCard previewMode={previewMode} setPreviewMode={setPreviewMode} previewKey={previewKey} />
        </>
      ) : isDarkNews ? (
        <>
          <div className="hpb-card">
            <div className="hpb-card-head">
              <div>
                <h3 className="hpb-card-title">Dark News Layout settings</h3>
                <p className="hpb-card-sub">Full Template 3 homepage: premium dark theme, 75/25 layout, hero, featured stories, most read, editor&apos;s choice &amp; more</p>
              </div>
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Hero</p>
              <div className="hpb-toggle-row">
                <span>Show Hero</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.heroEnabled !== false} onChange={function (e) { updateData({ heroEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.heroEnabled !== false && (
                <>
                  <div className="hpb-input-block">
                    <label>Category Label</label>
                    <input type="text" value={data.heroCategory || ''} onChange={function (e) { updateData({ heroCategory: e.target.value }); }} />
                  </div>
                  <div className="hpb-input-block">
                    <label>Headline (leave blank to use latest article)</label>
                    <input type="text" value={data.heroHeadline || ''} placeholder="Auto: uses most recent article" onChange={function (e) { updateData({ heroHeadline: e.target.value }); }} />
                  </div>
                </>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Right Sidebar (top)</p>
              <div className="hpb-toggle-row">
                <span>Trending Now widget</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.showTrendingWidget !== false} onChange={function (e) { updateData({ showTrendingWidget: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="hpb-toggle-row">
                <span>Newsletter widget</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.showNewsletterWidget !== false} onChange={function (e) { updateData({ showNewsletterWidget: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Featured Stories</p>
              <div className="hpb-toggle-row">
                <span>Show Featured Stories</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.featuredStoriesEnabled !== false} onChange={function (e) { updateData({ featuredStoriesEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.featuredStoriesEnabled !== false && (
                <div className="hpb-input-block">
                  <label>Number of stories: {data.featuredStoriesCount || 4}</label>
                  <input type="range" min="2" max="6" value={data.featuredStoriesCount || 4} onChange={function (e) { updateData({ featuredStoriesCount: parseInt(e.target.value, 10) }); }} />
                </div>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Latest News</p>
              <div className="hpb-toggle-row">
                <span>Show Latest News</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.latestNewsEnabled !== false} onChange={function (e) { updateData({ latestNewsEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.latestNewsEnabled !== false && (
                <div className="hpb-input-block">
                  <label>Number of articles: {data.latestNewsLimit || 6}</label>
                  <input type="range" min="3" max="10" value={data.latestNewsLimit || 6} onChange={function (e) { updateData({ latestNewsLimit: parseInt(e.target.value, 10) }); }} />
                </div>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Most Read</p>
              <div className="hpb-toggle-row">
                <span>Show Most Read</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.mostReadEnabled !== false} onChange={function (e) { updateData({ mostReadEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.mostReadEnabled !== false && (
                <div className="hpb-input-block">
                  <label>Number of items: {data.mostReadCount || 5}</label>
                  <input type="range" min="3" max="8" value={data.mostReadCount || 5} onChange={function (e) { updateData({ mostReadCount: parseInt(e.target.value, 10) }); }} />
                </div>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Editor&apos;s Choice</p>
              <div className="hpb-toggle-row">
                <span>Show Editor&apos;s Choice</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.editorsChoiceEnabled !== false} onChange={function (e) { updateData({ editorsChoiceEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.editorsChoiceEnabled !== false && (
                <div className="hpb-input-block">
                  <label>Number of items: {data.editorsChoiceCount || 4}</label>
                  <input type="range" min="2" max="6" value={data.editorsChoiceCount || 4} onChange={function (e) { updateData({ editorsChoiceCount: parseInt(e.target.value, 10) }); }} />
                </div>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Category Blocks</p>
              <div className="hpb-toggle-row">
                <span>Show Category Blocks</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.categoryBlocksEnabled !== false} onChange={function (e) { updateData({ categoryBlocksEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.categoryBlocksEnabled !== false && (
                <>
                  {(data.categoryBlocks || []).map(function (c, i) {
                    return (
                      <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 10 }}>
                        <select
                          style={{ flex: 1, height: 36, borderRadius: 8, border: '1px solid var(--border)', padding: '0 10px', fontSize: '0.82rem' }}
                          value={c.category}
                          onChange={function (e) { updateCategoryBlockEntry(i, { category: e.target.value }); }}
                        >
                          <option value="">Select category&hellip;</option>
                          {categories.map(function (cat) {
                            return <option key={cat.id} value={cat.name}>{cat.name}</option>;
                          })}
                        </select>
                        <input
                          type="number" min="1" max="6"
                          style={{ width: 60, height: 36, borderRadius: 8, border: '1px solid var(--border)', textAlign: 'center' }}
                          value={c.count}
                          onChange={function (e) { updateCategoryBlockEntry(i, { count: parseInt(e.target.value, 10) || 1 }); }}
                        />
                        <button type="button" className="btn-icon del" onClick={function () { removeCategoryBlockEntry(i); }}>
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    );
                  })}
                  <button type="button" className="hpb-btn" onClick={addCategoryBlockEntry}>
                    <i className="fa-solid fa-plus"></i> Add Category
                  </button>
                </>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Latest Articles</p>
              <div className="hpb-toggle-row">
                <span>Show Latest Articles Grid</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.latestGridEnabled !== false} onChange={function (e) { updateData({ latestGridEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.latestGridEnabled !== false && (
                <div className="hpb-input-block">
                  <label>Number of articles: {data.latestGridLimit || 6}</label>
                  <input type="range" min="3" max="9" value={data.latestGridLimit || 6} onChange={function (e) { updateData({ latestGridLimit: parseInt(e.target.value, 10) }); }} />
                </div>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Newsletter</p>
              <div className="hpb-toggle-row">
                <span>Show Newsletter Section</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.newsletterEnabled !== false} onChange={function (e) { updateData({ newsletterEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.newsletterEnabled !== false && (
                <>
                  <div className="hpb-input-block">
                    <label>Heading</label>
                    <input type="text" value={data.newsletterHeading || ''} onChange={function (e) { updateData({ newsletterHeading: e.target.value }); }} />
                  </div>
                  <div className="hpb-input-block">
                    <label>Subheading</label>
                    <input type="text" value={data.newsletterSubheading || ''} onChange={function (e) { updateData({ newsletterSubheading: e.target.value }); }} />
                  </div>
                </>
              )}
            </div>
          </div>

          <LivePreviewCard previewMode={previewMode} setPreviewMode={setPreviewMode} previewKey={previewKey} />
        </>
      ) : isMasonry ? (
        <>
          <div className="hpb-card">
            <div className="hpb-card-head">
              <div>
                <h3 className="hpb-card-title">Masonry Editorial Layout settings</h3>
                <p className="hpb-card-sub">Full homepage: hero masonry, editor&apos;s picks, latest+sidebar, category grid, trending, authors &amp; more</p>
              </div>
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Hero Masonry</p>
              <div className="hpb-toggle-row">
                <span>Show Hero Masonry</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.heroEnabled !== false} onChange={function (e) { updateData({ heroEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.heroEnabled !== false && (
                <div className="hpb-input-block">
                  <label>Number of stories in masonry: {data.heroMasonryCount || 5}</label>
                  <input type="range" min="3" max="7" value={data.heroMasonryCount || 5} onChange={function (e) { updateData({ heroMasonryCount: parseInt(e.target.value, 10) }); }} />
                </div>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Editor&apos;s Picks</p>
              <div className="hpb-toggle-row">
                <span>Show Editor&apos;s Picks</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.editorsPicksEnabled !== false} onChange={function (e) { updateData({ editorsPicksEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.editorsPicksEnabled !== false && (
                <div className="hpb-input-block">
                  <label>Number of picks: {data.editorsPicksCount || 3}</label>
                  <input type="range" min="2" max="5" value={data.editorsPicksCount || 3} onChange={function (e) { updateData({ editorsPicksCount: parseInt(e.target.value, 10) }); }} />
                </div>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Latest News + Sidebar</p>
              <div className="hpb-toggle-row">
                <span>Show Latest News</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.latestNewsEnabled !== false} onChange={function (e) { updateData({ latestNewsEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="hpb-toggle-row">
                <span>Trending Stories widget</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.showTrendingWidget !== false} onChange={function (e) { updateData({ showTrendingWidget: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">More News (Masonry Grid)</p>
              <div className="hpb-toggle-row">
                <span>Show More News</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.moreNewsEnabled !== false} onChange={function (e) { updateData({ moreNewsEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.moreNewsEnabled !== false && (
                <div className="hpb-input-block">
                  <label>Number of articles: {data.moreNewsLimit || 6}</label>
                  <input type="range" min="3" max="9" value={data.moreNewsLimit || 6} onChange={function (e) { updateData({ moreNewsLimit: parseInt(e.target.value, 10) }); }} />
                </div>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Category Grid</p>
              <div className="hpb-toggle-row">
                <span>Show Category Grid</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.categoryGridEnabled !== false} onChange={function (e) { updateData({ categoryGridEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.categoryGridEnabled !== false && (
                <>
                  {(data.categoryGridCategories || []).map(function (c, i) {
                    return (
                      <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 10 }}>
                        <select
                          style={{ flex: 1, height: 36, borderRadius: 8, border: '1px solid var(--border)', padding: '0 10px', fontSize: '0.82rem' }}
                          value={c.category}
                          onChange={function (e) { updateCategoryGridEntry(i, { category: e.target.value }); }}
                        >
                          <option value="">Select category&hellip;</option>
                          {categories.map(function (cat) {
                            return <option key={cat.id} value={cat.name}>{cat.name}</option>;
                          })}
                        </select>
                        <input
                          type="number" min="1" max="6"
                          style={{ width: 60, height: 36, borderRadius: 8, border: '1px solid var(--border)', textAlign: 'center' }}
                          value={c.count}
                          onChange={function (e) { updateCategoryGridEntry(i, { count: parseInt(e.target.value, 10) || 1 }); }}
                        />
                        <button type="button" className="btn-icon del" onClick={function () { removeCategoryGridEntry(i); }}>
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    );
                  })}
                  <button type="button" className="hpb-btn" onClick={addCategoryGridEntry}>
                    <i className="fa-solid fa-plus"></i> Add Category
                  </button>
                </>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Trending Stories</p>
              <div className="hpb-toggle-row">
                <span>Show Trending Stories</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.trendingStoriesEnabled !== false} onChange={function (e) { updateData({ trendingStoriesEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.trendingStoriesEnabled !== false && (
                <div className="hpb-input-block">
                  <label>Number of stories: {data.trendingStoriesCount || 6}</label>
                  <input type="range" min="3" max="9" value={data.trendingStoriesCount || 6} onChange={function (e) { updateData({ trendingStoriesCount: parseInt(e.target.value, 10) }); }} />
                </div>
              )}
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Featured Authors</p>
              <div className="hpb-toggle-row">
                <span>Show Featured Authors</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.featuredAuthorsEnabled !== false} onChange={function (e) { updateData({ featuredAuthorsEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div className="hpb-field-group">
              <p className="hpb-field-label">Newsletter</p>
              <div className="hpb-toggle-row">
                <span>Show Newsletter Section</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={data.newsletterEnabled !== false} onChange={function (e) { updateData({ newsletterEnabled: e.target.checked }); }} />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              {data.newsletterEnabled !== false && (
                <>
                  <div className="hpb-input-block">
                    <label>Heading</label>
                    <input type="text" value={data.newsletterHeading || ''} onChange={function (e) { updateData({ newsletterHeading: e.target.value }); }} />
                  </div>
                  <div className="hpb-input-block">
                    <label>Subheading</label>
                    <input type="text" value={data.newsletterSubheading || ''} onChange={function (e) { updateData({ newsletterSubheading: e.target.value }); }} />
                  </div>
                </>
              )}
            </div>
          </div>

          <LivePreviewCard previewMode={previewMode} setPreviewMode={setPreviewMode} previewKey={previewKey} />
        </>
      ) : (
        <div className="hpb-card">
          <div className="hpb-coming-soon">
            <i className="fa-solid fa-hammer"></i>
            <strong>{activeTemplate ? activeTemplate.name : 'This template'}</strong>&apos;s block editor is coming in a future update.
            <br />
            You can still select and save it &mdash; the live site will use the default layout until this template is fully built.
          </div>
        </div>
      )}
    </div>
  );
}

function LivePreviewCard({ previewMode, setPreviewMode, previewKey }) {
  return (
    <div className="hpb-card">
      <div className="hpb-preview-toolbar">
        <span className="hpb-preview-label">Live Preview</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>Updates after Save</span>
          <div className="hpb-device-group">
            <button className={'hpb-device-btn' + (previewMode === 'desktop' ? ' active' : '')} onClick={function () { setPreviewMode('desktop'); }}>
              <i className="fa-solid fa-desktop"></i>
            </button>
            <button className={'hpb-device-btn' + (previewMode === 'tablet' ? ' active' : '')} onClick={function () { setPreviewMode('tablet'); }}>
              <i className="fa-solid fa-tablet-screen-button"></i>
            </button>
            <button className={'hpb-device-btn' + (previewMode === 'mobile' ? ' active' : '')} onClick={function () { setPreviewMode('mobile'); }}>
              <i className="fa-solid fa-mobile-screen"></i>
            </button>
          </div>
          <a className="hpb-btn" href="/" target="_blank" rel="noreferrer">Open</a>
        </div>
      </div>
      <div className="hpb-preview-body">
        <iframe
          key={previewKey}
          src="/"
          title="Live homepage preview"
          className="hpb-preview-frame"
          style={{
            width: previewMode === 'mobile' ? 320 : previewMode === 'tablet' ? 600 : '100%',
            height: previewMode === 'mobile' ? 560 : previewMode === 'tablet' ? 500 : 460,
          }}
        />
      </div>
    </div>
  );
}
