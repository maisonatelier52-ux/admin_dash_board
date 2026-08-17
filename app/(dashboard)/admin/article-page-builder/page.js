'use client';

import { useState, useEffect } from 'react';
import '../../../../styles/article-page-builder.css';
import { pageBuilderApi, articlesApi } from '../../../../apis/adminApi';

const TABS = [
  { id: 'layout', label: 'Layout', icon: 'fa-table-cells-large' },
  { id: 'builder', label: 'Content Builder', icon: 'fa-pen-nib' },
  { id: 'meta', label: 'Meta & Sharing', icon: 'fa-circle-info' },
  { id: 'style', label: 'Content Style', icon: 'fa-text-height' },
  { id: 'related', label: 'Related Articles', icon: 'fa-table-cells' },
  { id: 'comments', label: 'Comments', icon: 'fa-comment' },
  { id: 'font', label: 'Font', icon: 'fa-font' }
];

const LAYOUT_OPTIONS = ['Classic + Sidebar', 'Full Width', 'Magazine (Drop Cap)', 'Minimal', 'Photo Essay', 'Video Article'];

const BLOCK_META = {
  paragraph: { icon: 'fa-solid fa-paragraph', label: 'TEXT' },
  heading: { icon: 'fa-solid fa-heading', label: 'HEADING' },
  quote: { icon: 'fa-solid fa-quote-left', label: 'QUOTE' },
  image: { icon: 'fa-solid fa-image', label: 'IMAGE' }
};

const BLOCK_DEFAULTS = {
  paragraph: 'New paragraph text goes here.',
  heading: 'New Section Heading',
  quote: 'A memorable pull quote from the article.',
  image: 'Image caption'
};

const FONT_OPTIONS = [
  { value: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif", label: 'System Default' },
  { value: "'Playfair Display',Georgia,serif", label: 'Playfair Display (Serif)' },
  { value: 'Georgia,serif', label: 'Georgia (Serif)' },
  { value: 'Merriweather,Georgia,serif', label: 'Merriweather (Serif)' }
];

const TITLE_SIZES = { small: '16px', medium: '19px', large: '23px' };
const BODY_SIZES = { small: '11.5px', medium: '12.5px', large: '14px' };
const LINE_SPACING = { tight: '1.35', normal: '1.6', relaxed: '1.9' };

const DEFAULT_STATE = {
  layout: 'Classic + Sidebar',
  blocks: [
    { type: 'paragraph', text: 'Chipmakers and software teams are racing to bring powerful AI capabilities directly onto phones and laptops, reducing reliance on the cloud.' },
    { type: 'quote', text: 'This shift changes everything about how we think about privacy and speed.' },
    { type: 'paragraph', text: 'Analysts expect on-device models to reshape how apps are built over the next two years.' }
  ],
  meta: {
    categoryBadge: true,
    authorBio: true,
    readingTime: true,
    publishedDate: false,
    shareButtons: true,
    categoryLabel: 'Technology'
  },
  style: { bodySize: 'medium', lineSpacing: 'normal', dropCap: false },
  related: { enabled: true, style: 'grid', count: 3 },
  comments: { enabled: true, style: 'threaded', moderation: false },
  font: { family: FONT_OPTIONS[0].value, label: FONT_OPTIONS[0].label, titleSize: 'medium' }
};

function LayoutPreviewBox({ id }) {
  if (id === 'Classic + Sidebar') {
    return (
      <div className="preview-box">
        <div className="pb-col">
          <div className="bar title" style={{ width: '70%' }}></div>
          <div className="bar" style={{ width: '95%' }}></div>
          <div className="bar" style={{ width: '88%' }}></div>
          <div className="bar" style={{ width: '60%' }}></div>
        </div>
        <div className="sidebar-box"></div>
      </div>
    );
  }
  if (id === 'Full Width') {
    return (
      <div className="preview-box">
        <div className="pb-col" style={{ alignItems: 'center' }}>
          <div className="bar title" style={{ width: '55%' }}></div>
          <div className="bar" style={{ width: '92%' }}></div>
          <div className="bar" style={{ width: '85%' }}></div>
          <div className="bar" style={{ width: '70%' }}></div>
        </div>
      </div>
    );
  }
  if (id === 'Magazine (Drop Cap)') {
    return (
      <div className="preview-box">
        <div className="pb-col">
          <div className="bar title" style={{ width: '65%' }}></div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
            <span className="drop-cap-a">A</span>
            <div className="pb-col" style={{ gap: 6 }}>
              <div className="bar" style={{ width: '90%' }}></div>
              <div className="bar" style={{ width: '80%' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (id === 'Minimal') {
    return (
      <div className="preview-box">
        <div className="pb-col" style={{ alignItems: 'center' }}>
          <div className="bar title" style={{ width: '50%' }}></div>
          <div className="bar" style={{ width: '70%' }}></div>
          <div className="bar" style={{ width: '60%' }}></div>
        </div>
      </div>
    );
  }
  if (id === 'Photo Essay') {
    return (
      <div className="preview-box">
        <div className="pb-col">
          <div style={{ display: 'flex', gap: 6 }}>
            <div className="photo-block"></div>
            <div className="photo-block"></div>
          </div>
          <div className="bar" style={{ width: '80%' }}></div>
        </div>
      </div>
    );
  }
  // Video Article
  return (
    <div className="preview-box dark-box">
      <div className="play-icon"><i className="fa-solid fa-play"></i></div>
    </div>
  );
}

export default function ArticlePageBuilderPage() {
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
    pageBuilderApi.get('article')
      .then(function (res) {
        if (cancelled) return;
        const data = res && res.data;
        if (data && Object.keys(data).length > 0) {
          setState(Object.assign({}, DEFAULT_STATE, data));
        }
      })
      .catch(function (err) {
        if (!cancelled) setError(err.message || 'Failed to load article page settings.');
      })
      .finally(function () {
        if (!cancelled) setLoading(false);
      });

    articlesApi.list()
      .then(function (res) {
        if (cancelled) return;
        const list = res && res.data;
        const published = (list || []).find(function (a) { return a.status === 'Published' && a.slug; });
        if (published) {
          setPreviewUrl('/' + (published.category || 'news').toLowerCase() + '/' + published.slug);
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

  // ---- Content block helpers ----
  function updateBlockText(i, value) {
    setState(function (prev) {
      const blocks = prev.blocks.map(function (b, idx) {
        return idx === i ? Object.assign({}, b, { text: value }) : b;
      });
      return Object.assign({}, prev, { blocks: blocks });
    });
  }

  function deleteBlock(i) {
    setState(function (prev) {
      const blocks = prev.blocks.slice();
      blocks.splice(i, 1);
      return Object.assign({}, prev, { blocks: blocks });
    });
  }

  function addBlock(type) {
    setState(function (prev) {
      return Object.assign({}, prev, { blocks: [...prev.blocks, { type: type, text: BLOCK_DEFAULTS[type] }] });
    });
  }

  function handleSaveClick() {
    setSaving(true);
    setError('');
    pageBuilderApi.save('article', state)
      .then(function () {
        setSaved(true);
        setPreviewKey(function (k) { return k + 1; });
        setTimeout(function () { setSaved(false); }, 1400);
      })
      .catch(function (err) {
        setError(err.message || 'Failed to save article page settings.');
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
  const isMinimal = state.layout === 'Minimal';
  const useDropCap = state.style.dropCap || state.layout === 'Magazine (Drop Cap)';
  let firstParaUsed = false;

  const showByline = state.meta.authorBio || state.meta.readingTime || state.meta.publishedDate;
  const bylineParts = [];
  if (state.meta.authorBio) bylineParts.push('By Sarah Smith');
  if (state.meta.publishedDate) bylineParts.push('Jul 8, 2026');
  if (state.meta.readingTime) bylineParts.push('4 min read');

  if (loading) {
    return (
      <div className="art-builder">
        <div className="page-head">
          <div>
            <h1>Article Page Builder</h1>
            <p>Loading your saved article page settings…</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="art-builder">
      <div className="page-head">
        <div>
          <h1>Article Page Builder</h1>
          <p>Design how a single article/post page looks. Changes saved here apply to every article.</p>
          {error && <p style={{ color: '#dc2626', marginTop: 4 }}>{error}</p>}
        </div>
        <div className="head-actions">
          <button className="btn btn-outline" onClick={handleReset}>
            <i className="fa-solid fa-rotate-left"></i>Reset to Default
          </button>
          <button className="btn btn-primary" onClick={handleSaveClick} disabled={saving}>
            <i className={'fa-solid ' + (saved ? 'fa-check' : 'fa-floppy-disk')}></i>
            {saving ? 'Saving…' : saved ? 'Saved!' : 'Save Article Page'}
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
              <h3>Article Layout</h3>
              <p className="hint">Choose how the article body and sidebar are arranged.</p>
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

          {activeTab === 'builder' && (
            <div className="tab-panel active">
              <h3>Article Body Blocks</h3>
              <p className="hint">Add and arrange the content blocks used to build out the article body.</p>
              <div>
                {state.blocks.map(function (block, i) {
                  const meta = BLOCK_META[block.type];
                  return (
                    <div className="block-row" key={i}>
                      <i className="fa-solid fa-grip-vertical grip"></i>
                      <div className="block-type-icon"><i className={meta.icon}></i></div>
                      <span className="block-type-label">{meta.label}</span>
                      <input
                        type="text"
                        value={block.text}
                        placeholder={block.type === 'image' ? 'Image caption' : 'Enter text'}
                        onChange={function (e) { updateBlockText(i, e.target.value); }}
                      />
                      <button className="block-del-btn" onClick={function () { deleteBlock(i); }}>
                        <i className="fa-solid fa-trash-can"></i>
                      </button>
                    </div>
                  );
                })}
              </div>
              <div className="add-block-row">
                <button className="add-block-btn" onClick={function () { addBlock('paragraph'); }}>
                  <i className="fa-solid fa-plus"></i> Paragraph
                </button>
                <button className="add-block-btn" onClick={function () { addBlock('heading'); }}>
                  <i className="fa-solid fa-plus"></i> Heading
                </button>
                <button className="add-block-btn" onClick={function () { addBlock('quote'); }}>
                  <i className="fa-solid fa-plus"></i> Pull Quote
                </button>
                <button className="add-block-btn" onClick={function () { addBlock('image'); }}>
                  <i className="fa-solid fa-plus"></i> Image
                </button>
              </div>
            </div>
          )}

          {activeTab === 'meta' && (
            <div className="tab-panel active">
              <h3>Meta &amp; Sharing</h3>
              <p className="hint">Control which article metadata and sharing options are shown.</p>
              <div className="field-row">
                <label><i className="fa-solid fa-tag"></i>Category badge</label>
                <div
                  className={'toggle ' + (state.meta.categoryBadge ? 'on' : '')}
                  onClick={function () { patch('meta', { categoryBadge: !state.meta.categoryBadge }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-user"></i>Author bio</label>
                <div
                  className={'toggle ' + (state.meta.authorBio ? 'on' : '')}
                  onClick={function () { patch('meta', { authorBio: !state.meta.authorBio }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-clock"></i>Reading time</label>
                <div
                  className={'toggle ' + (state.meta.readingTime ? 'on' : '')}
                  onClick={function () { patch('meta', { readingTime: !state.meta.readingTime }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-calendar"></i>Published date</label>
                <div
                  className={'toggle ' + (state.meta.publishedDate ? 'on' : '')}
                  onClick={function () { patch('meta', { publishedDate: !state.meta.publishedDate }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-share-nodes"></i>Share buttons</label>
                <div
                  className={'toggle ' + (state.meta.shareButtons ? 'on' : '')}
                  onClick={function () { patch('meta', { shareButtons: !state.meta.shareButtons }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-block" style={{ marginTop: 18 }}>
                <label>Category label</label>
                <input
                  type="text"
                  className="text-input"
                  value={state.meta.categoryLabel}
                  onChange={function (e) { patch('meta', { categoryLabel: e.target.value }); }}
                />
              </div>
            </div>
          )}

          {activeTab === 'style' && (
            <div className="tab-panel active">
              <h3>Content Style</h3>
              <p className="hint">Fine-tune how article text is displayed.</p>
              <div className="field-block">
                <label>Body text size</label>
                <div className="size-group">
                  {['small', 'medium', 'large'].map(function (sz) {
                    return (
                      <div
                        key={sz}
                        className={'size-btn ' + (state.style.bodySize === sz ? 'active' : '')}
                        onClick={function () { patch('style', { bodySize: sz }); }}
                      >
                        {sz.charAt(0).toUpperCase() + sz.slice(1)}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="field-block">
                <label>Line spacing</label>
                <div className="size-group">
                  {['tight', 'normal', 'relaxed'].map(function (ls) {
                    return (
                      <div
                        key={ls}
                        className={'size-btn ' + (state.style.lineSpacing === ls ? 'active' : '')}
                        onClick={function () { patch('style', { lineSpacing: ls }); }}
                      >
                        {ls.charAt(0).toUpperCase() + ls.slice(1)}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-a"></i>Drop cap first letter</label>
                <div
                  className={'toggle ' + (state.style.dropCap ? 'on' : '')}
                  onClick={function () { patch('style', { dropCap: !state.style.dropCap }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'related' && (
            <div className="tab-panel active">
              <h3>Related Articles</h3>
              <p className="hint">Show suggested articles at the end of the page.</p>
              <div className="field-row">
                <label><i className="fa-solid fa-table-cells"></i>Show related articles</label>
                <div
                  className={'toggle ' + (state.related.enabled ? 'on' : '')}
                  onClick={function () { patch('related', { enabled: !state.related.enabled }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-block" style={{ marginTop: 18 }}>
                <label>Display style</label>
                <select
                  className="select-input"
                  value={state.related.style}
                  onChange={function (e) { patch('related', { style: e.target.value }); }}
                >
                  <option value="grid">Grid</option>
                  <option value="list">List</option>
                  <option value="carousel">Carousel</option>
                </select>
              </div>
              <div className="field-block">
                <label>Number of articles</label>
                <div className="size-group">
                  {[2, 3, 4].map(function (n) {
                    return (
                      <div
                        key={n}
                        className={'size-btn ' + (state.related.count === n ? 'active' : '')}
                        onClick={function () { patch('related', { count: n }); }}
                      >
                        {n}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'comments' && (
            <div className="tab-panel active">
              <h3>Comments</h3>
              <p className="hint">Manage how readers can discuss this article.</p>
              <div className="field-row">
                <label><i className="fa-solid fa-comment"></i>Enable comments</label>
                <div
                  className={'toggle ' + (state.comments.enabled ? 'on' : '')}
                  onClick={function () { patch('comments', { enabled: !state.comments.enabled }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
              <div className="field-block" style={{ marginTop: 18 }}>
                <label>Comment style</label>
                <select
                  className="select-input"
                  value={state.comments.style}
                  onChange={function (e) { patch('comments', { style: e.target.value }); }}
                >
                  <option value="threaded">Threaded</option>
                  <option value="flat">Flat</option>
                </select>
              </div>
              <div className="field-row">
                <label><i className="fa-solid fa-shield-halved"></i>Require moderation</label>
                <div
                  className={'toggle ' + (state.comments.moderation ? 'on' : '')}
                  onClick={function () { patch('comments', { moderation: !state.comments.moderation }); }}
                >
                  <div className="knob"></div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'font' && (
            <div className="tab-panel active">
              <h3>Article Font</h3>
              <p className="hint">Set the typeface used for the article title and body.</p>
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

        <div className="builder-sidebar">
          <div className="side-card">
            <div className="side-head">
              <h4>Article Meta</h4>
              <a style={{ cursor: 'pointer' }} onClick={function () { setActiveTab('meta'); }}>
                Edit <i className="fa-solid fa-chevron-right"></i>
              </a>
            </div>
            <div className="field-row">
              <label>Author Bio</label>
              <div
                className={'toggle ' + (state.meta.authorBio ? 'on' : '')}
                onClick={function () { patch('meta', { authorBio: !state.meta.authorBio }); }}
              >
                <div className="knob"></div>
              </div>
            </div>
            <div className="field-row">
              <label>Reading Time</label>
              <div
                className={'toggle ' + (state.meta.readingTime ? 'on' : '')}
                onClick={function () { patch('meta', { readingTime: !state.meta.readingTime }); }}
              >
                <div className="knob"></div>
              </div>
            </div>
          </div>

          <div className="side-card">
            <div className="side-head">
              <h4>Comments</h4>
              <a style={{ cursor: 'pointer' }} onClick={function () { setActiveTab('comments'); }}>
                Edit <i className="fa-solid fa-chevron-right"></i>
              </a>
            </div>
            <div className="field-row">
              <label>Enable comments</label>
              <div
                className={'toggle ' + (state.comments.enabled ? 'on' : '')}
                onClick={function () { patch('comments', { enabled: !state.comments.enabled }); }}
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
            {previewUrl ? (
              <>
                <div className={'preview-frame device-' + previewDevice} style={{ maxHeight: 500, overflow: 'hidden' }}>
                  <iframe
                    key={previewKey}
                    src={previewUrl}
                    title="Live article preview"
                    style={{
                      width: previewDevice === 'mobile' ? 320 : previewDevice === 'tablet' ? 600 : '100%',
                      height: 480,
                      border: '1px solid var(--border)',
                      borderRadius: 8,
                      background: '#fff',
                    }}
                  />
                </div>
                <div className="foot-note">Shows a real published article. Click Save to update it.</div>
              </>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                No published articles yet — publish one to see a live preview here.
              </p>
            )}
          </div>

          <div className="side-card">
            <div className="side-head">
              <h4>Preview</h4>
            </div>
            <div className="preview-frame">
              {state.layout === 'Video Article' && (
                <div className="preview-video-box">
                  <div className="play-icon"><i className="fa-solid fa-play"></i></div>
                </div>
              )}
              {state.layout === 'Photo Essay' && (
                <div className="preview-photo-row">
                  <div className="photo-block"></div>
                  <div className="photo-block"></div>
                </div>
              )}
              {state.meta.categoryBadge && (
                <div className="preview-badge">{state.meta.categoryLabel.toUpperCase()}</div>
              )}
              <div className="preview-title" style={{ fontFamily: state.font.family, fontSize: TITLE_SIZES[state.font.titleSize] }}>
                The Rise of On-Device AI Models
              </div>
              {showByline && (
                <div className="preview-byline">
                  {state.meta.authorBio && <div className="preview-avatar"></div>}
                  <span>{bylineParts.join(' · ')}</span>
                </div>
              )}
              <div className="preview-body" style={{ gap: state.layout === 'Classic + Sidebar' ? 16 : 0 }}>
                <div className="preview-main">
                  {state.blocks.map(function (block, i) {
                    if (block.type === 'paragraph') {
                      if (useDropCap && !firstParaUsed) {
                        firstParaUsed = true;
                        const first = block.text.charAt(0);
                        const rest = block.text.slice(1);
                        return (
                          <div key={i} className="preview-text" style={{ fontSize: BODY_SIZES[state.style.bodySize], lineHeight: LINE_SPACING[state.style.lineSpacing] }}>
                            <span className="dropcap">{first}</span>{rest}
                          </div>
                        );
                      }
                      return (
                        <div key={i} className="preview-text" style={{ fontSize: BODY_SIZES[state.style.bodySize], lineHeight: LINE_SPACING[state.style.lineSpacing] }}>
                          {block.text}
                        </div>
                      );
                    }
                    if (block.type === 'heading' && !isMinimal) {
                      return <div key={i} className="preview-heading" style={{ fontFamily: state.font.family }}>{block.text}</div>;
                    }
                    if (block.type === 'quote' && !isMinimal) {
                      return <div key={i} className="preview-quote">&quot;{block.text}&quot;</div>;
                    }
                    if (block.type === 'image' && !isMinimal && state.layout !== 'Photo Essay') {
                      return <div key={i} className="photo-block" style={{ height: 44, marginBottom: 10 }}></div>;
                    }
                    return null;
                  })}
                </div>
                {state.layout === 'Classic + Sidebar' && <div className="preview-sidebar"></div>}
              </div>
              <div className="preview-note">Reflects your {state.layout} Layout &amp; Font selections.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}