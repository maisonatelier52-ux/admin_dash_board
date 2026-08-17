import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '../../_components/Header';
import Footer from '../../_components/Footer';
import { publicApi } from '../../../../apis/publicApi';

const KNOWN_CATEGORIES = [
  'world', 'us', 'business', 'finance', 'entertainment', 'technology', 'politics', 'sports',
];

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function shortDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function readingTime(content) {
  const words = String(content || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function authorSlugFor(name) {
  return String(name || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

const SOCIAL_ICON_MAP = {
  twitter: '/site-assets/images/twitter.webp',
  x: '/site-assets/images/twitter.webp',
  substack: '/site-assets/images/substack.webp',
  reddit: '/site-assets/images/reddit.png',
  medium: '/site-assets/images/medium.webp',
  facebook: '/site-assets/images/facebook.png',
};

// Splits an article's plain-text content into typed blocks so the saved
// layout/style choices (drop cap, quote styling, headings) can be applied.
// Convention: a line starting with "> " is a pull quote, "## " is a heading,
// everything else is a normal paragraph. Blank lines separate blocks.
function parseContentBlocks(content) {
  const paras = String(content || '').split(/\n{2,}/).filter(Boolean);
  return paras.map((para) => {
    const trimmed = para.trim();
    if (trimmed.startsWith('> ')) {
      return { type: 'quote', text: trimmed.slice(2).trim() };
    }
    if (trimmed.startsWith('## ')) {
      return { type: 'heading', text: trimmed.slice(3).trim() };
    }
    return { type: 'paragraph', text: para };
  });
}

export default async function ArticleDetailPage({ params }) {
  const { category, slug } = await params;
  const categorySlug = category.toLowerCase();

  if (!KNOWN_CATEGORIES.includes(categorySlug)) {
    notFound();
  }

  const [article, pageConfig, allAuthors, authorPageConfig, allArticlesForNav] = await Promise.all([
    publicApi.getArticleBySlug(slug),
    publicApi.getPageBuilder('article'),
    publicApi.getAuthors(),
    publicApi.getPageBuilder('author'),
    publicApi.getArticles({ limit: 200 }),
  ]);
  if (!article) {
    notFound();
  }

  const meta = pageConfig.meta || {};
  const style = pageConfig.style || {};
  const related = pageConfig.related || { enabled: true, count: 2 };
  const font = pageConfig.font || {};
  const layout = pageConfig.layout || 'Classic + Sidebar';

  const showCategoryBadge = meta.categoryBadge !== false;
  const showAuthorBio = meta.authorBio !== false;
  const showReadingTime = meta.readingTime !== false;
  const showPublishedDate = meta.publishedDate !== false;
  const showShareButtons = meta.shareButtons !== false;

  const bodyFontSize = { small: '14px', medium: '16px', large: '18px' }[style.bodySize] || '16px';
  const lineSpacing = { tight: '1.5', normal: '1.8', relaxed: '2.1' }[style.lineSpacing] || '1.8';
  const useDropCap = !!style.dropCap || layout === 'Magazine (Drop Cap)';

  // Layout-driven structure:
  // - Classic + Sidebar / Magazine (Drop Cap): full layout with right sidebar (default)
  // - Full Width / Minimal: no sidebar, centered narrower column
  // - Minimal: also drops image, share buttons, and tags for a stripped-down read
  // - Photo Essay: image-forward, no sidebar, larger inline visuals
  // - Video Article: dark video-style hero instead of a plain image, no sidebar
  const hasSidebar = layout === 'Classic + Sidebar' || layout === 'Magazine (Drop Cap)';
  const isMinimal = layout === 'Minimal';
  const isPhotoEssay = layout === 'Photo Essay';
  const isVideoArticle = layout === 'Video Article';
  const containerClass = hasSidebar ? 'cat-two-container' : 'cat-two-container no-sidebar';
  const contentBlocks = parseContentBlocks(article.content);

  const label = categorySlug === 'us' ? 'U.S' : categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1);
  const relatedCount = related.enabled === false ? 0 : (related.count || 2);
  const [relatedRaw, recent] = await Promise.all([
    relatedCount > 0 ? publicApi.getArticles({ category: categorySlug, limit: relatedCount + 1 }) : Promise.resolve([]),
    publicApi.getArticles({ limit: 5 }),
  ]);
  const relatedFiltered = relatedRaw.filter((a) => a.slug !== article.slug).slice(0, relatedCount);
  const recentPosts = recent.filter((a) => a.slug !== article.slug).slice(0, 4);

  const authorRecord = (allAuthors || []).find(
    (a) => a.name && article.author && a.name.toLowerCase() === article.author.toLowerCase()
  );
  const authorHref = authorRecord ? `/author/${authorRecord.slug}` : `/author/${authorSlugFor(article.author)}`;
  const authorPostCount = article.author
    ? allArticlesForNav.filter((a) => a.author && a.author.toLowerCase() === article.author.toLowerCase()).length
    : 0;
  const authorSocialLinks = (authorPageConfig && authorPageConfig.social && authorPageConfig.social.links) || [];

  // Prev/Next within the same category, based on publish order (newest first).
  const inCategory = allArticlesForNav.filter((a) => (a.category || '').toLowerCase() === categorySlug);
  const currentIdx = inCategory.findIndex((a) => a.slug === article.slug);
  const prevArticle = currentIdx > 0 ? inCategory[currentIdx - 1] : null;
  const nextArticle = currentIdx !== -1 && currentIdx < inCategory.length - 1 ? inCategory[currentIdx + 1] : null;

  const articleStyle = font.family ? { fontFamily: font.family } : {};

  return (
    <main>
      <Header activePath={`/${categorySlug}`} />

      <header className="detail-header">
        <div className="detail-header-wrapper">
          <div className="detail-nav">
            <Link title="Home" href="/" className="detail-nav-link">Home</Link>
            <span className="detail-nav-divider"> &gt; </span>
            <Link title={label} href={`/${categorySlug}`} className="detail-nav-link">{label}</Link>
          </div>
          <div className="detail-top-meta">
            <span className="detail-top-meta-divider">|</span>
            {showReadingTime && <span className="detail-top-meta-item">{readingTime(article.content)} Mins</span>}
          </div>
        </div>
      </header>

      <div className={containerClass} style={articleStyle}>
        <div className="cat-col">
          <div className="detail-container" style={{ padding: '0 20px 0' }}>
            <h1 className="detail-title">{article.title}</h1>

            {showCategoryBadge && (
              <div style={{ marginTop: 6 }}>
                <Link title={label} href={`/${categorySlug}`} className="detail-2-tag-link">{label}</Link>
              </div>
            )}

            <div className="detail-post-meta">
              {showPublishedDate && <span className="detail-post-date">{formatDate(article.date)}</span>}
              {article.author && (
                <Link title={article.author} href={authorHref} className="detail-post-author">
                  <strong> {article.author}</strong>
                </Link>
              )}
            </div>

            {isVideoArticle && article.image ? (
              <figure className="detail-featured-image">
                <div className="detail-video-hero" style={{ backgroundImage: `url(${article.image})` }}>
                  <div className="detail-video-play"><i className="fa-solid fa-play"></i></div>
                </div>
                {article.imageCaption && (
                  <figcaption className="detail-image-caption">{article.imageCaption}</figcaption>
                )}
              </figure>
            ) : !isMinimal && article.image && (
              <figure className="detail-featured-image">
                <img
                  src={article.image}
                  alt={article.title}
                  className="detail-image"
                  width="850"
                  height={isPhotoEssay ? 640 : 570}
                />
                {article.imageCaption && (
                  <figcaption className="detail-image-caption">{article.imageCaption}</figcaption>
                )}
              </figure>
            )}

            <article className="detail-content" style={{ fontSize: bodyFontSize, lineHeight: lineSpacing }}>
              {contentBlocks.map((block, i) => {
                if (block.type === 'heading') {
                  return <h2 key={i}>{block.text}</h2>;
                }
                if (block.type === 'quote') {
                  return <blockquote key={i} className="detail-quote-box">{block.text}</blockquote>;
                }
                if (isPhotoEssay && i > 0 && i % 2 === 0 && article.image) {
                  return (
                    <div key={i}>
                      <img src={article.image} alt="" className="detail-image" style={{ margin: '20px 0' }} />
                      {useDropCap && i === 0 ? (
                        <p><span className="detail-dropcap">{block.text.charAt(0)}</span>{block.text.slice(1)}</p>
                      ) : (
                        <p>{block.text}</p>
                      )}
                    </div>
                  );
                }
                if (useDropCap && i === 0 && block.text.length > 0) {
                  return (
                    <p key={i}>
                      <span className="detail-dropcap">{block.text.charAt(0)}</span>
                      {block.text.slice(1)}
                    </p>
                  );
                }
                return <p key={i}>{block.text}</p>;
              })}
            </article>

            {showShareButtons && !isMinimal && (
              <div className="share-container">
                <div className="share-left">
                  <img src="/site-assets/images/share.png" alt="" style={{ width: 14, height: 14 }} />
                  Share this article
                </div>
                <div className="share-icons">
                  <a className="circle" href="https://x.com/intent/tweet" title="Share on X" target="_blank" rel="noreferrer">
                    <img src="/site-assets/images/twitter.webp" alt="Share on X" />
                  </a>
                  <a className="circle" href="https://www.facebook.com/sharer/sharer.php" title="Share on Facebook" target="_blank" rel="noreferrer">
                    <img src="/site-assets/images/facebook.png" alt="Share on Facebook" />
                  </a>
                </div>
              </div>
            )}

            <div className="detail-2-container">
              {(prevArticle || nextArticle) && (
                <div className="detail-2-post-navigation">
                  {prevArticle ? (
                    <Link
                      title={prevArticle.title}
                      href={`/${categorySlug}/${prevArticle.slug}`}
                      className="detail-2-nav-link detail-2-nav-prev"
                    >
                      {prevArticle.title}
                    </Link>
                  ) : <span></span>}
                  {nextArticle && (
                    <Link
                      title={nextArticle.title}
                      href={`/${categorySlug}/${nextArticle.slug}`}
                      className="detail-2-nav-link detail-2-nav-next"
                    >
                      {nextArticle.title}
                    </Link>
                  )}
                </div>
              )}

              <div className="detail-2-tags-nav">
                <span className="detail-2-tags-label">Tags:</span>
                <ul className="detail-2-tags-list">
                  <li className="detail-2-tag-item">
                    <Link title="Home" href="/" className="detail-2-tag-link">Home</Link>
                    <span className="detail-2-tag-separator">,</span>
                  </li>
                  {KNOWN_CATEGORIES.map((c) => (
                    <li className="detail-2-tag-item" key={c}>
                      <Link title={c} href={`/${c}`} className="detail-2-tag-link">
                        {c === 'us' ? 'U.S' : c.charAt(0).toUpperCase() + c.slice(1)}
                      </Link>
                      <span className="detail-2-tag-separator">,</span>
                    </li>
                  ))}
                </ul>
              </div>

              {showAuthorBio && article.author && (
                <div className="detail-2-author-section">
                  <div className="detail-2-author-box">
                    {authorRecord && authorRecord.image && (
                      <div className="detail-2-author-avatar">
                        <img
                          src={authorRecord.image}
                          alt={article.author}
                          className="detail-2-avatar-image"
                        />
                      </div>
                    )}
                    <div className="detail-2-author-info">
                      <div className="detail-2-author-date">Editor / Published posts: {authorPostCount}</div>
                      <h3 className="detail-2-author-name">
                        <Link title={article.author} href={authorHref} className="detail-2-author-name-link">
                          {article.author}
                        </Link>
                      </h3>
                      {authorRecord && authorRecord.bio && (
                        <p className="detail-2-author-bio">{authorRecord.bio}</p>
                      )}
                      {authorSocialLinks.length > 0 && (
                        <div className="detail-2-author-social">
                          {authorSocialLinks.map((s, i) => {
                            const icon = SOCIAL_ICON_MAP[(s.platform || '').toLowerCase()];
                            if (!icon) return null;
                            return (
                              <a key={i} href={s.url} target="_blank" rel="noreferrer" className="detail-2-social-link" title={s.platform}>
                                <img src={icon} alt={s.platform} />
                              </a>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {relatedFiltered.length > 0 && (
                <div className="detail-2-related-section">
                  <h2 className="detail-2-related-title">Related Post</h2>
                  <div className="detail-2-related-grid">
                    {relatedFiltered.map((r) => (
                      <Link
                        key={r.id}
                        title={r.title}
                        href={`/${categorySlug}/${r.slug}`}
                        className="detail-2-related-item"
                      >
                        {r.image && (
                          <img src={r.image} alt={r.title} className="detail-2-related-image" />
                        )}
                        <h3 className="detail-2-related-post-title">{r.title}</h3>
                        <div className="detail-2-related-date">{shortDate(r.date)}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="detail-2-comments-section">
                <h2 className="detail-2-comments-header">Comments</h2>
                <p style={{ fontSize: 14, color: '#777' }}>Be the first to comment on this article.</p>
              </div>

              <div className="detail-2-reply-section">
                <h2 className="detail-2-reply-title">Leave A Reply</h2>
                <form className="detail-2-reply-form">
                  <div className="detail-2-form-row">
                    <input type="text" className="detail-2-form-input" placeholder="Your Name*" />
                    <input type="email" className="detail-2-form-input" placeholder="Your Email*" />
                  </div>
                  <input type="text" className="detail-2-form-input" placeholder="Your website" />
                  <textarea className="detail-2-form-textarea" placeholder="Your Comment here..."></textarea>
                  <button type="submit" className="detail-2-submit-button">Submit</button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {hasSidebar && (
          <aside className="cat-two-sidebar">
            <div className="sticky">
              <div className="cat-two-search-box">
                <form className="cat-two-search-form">
                  <input type="text" className="cat-two-search-input" placeholder="Search…" />
                  <button type="submit" className="cat-two-search-button">Search</button>
                </form>
              </div>

              {recentPosts.length > 0 && (
                <div className="cat-two-recent-posts">
                  <h2 className="cat-two-sidebar-title">RECENT POST</h2>
                  <ul className="cat-two-posts-list">
                    {recentPosts.map((r, ri) => (
                      <li className="cat-two-post-item" key={ri + '-' + (r.id || 'x')}>
                        <Link
                          title={r.title}
                          href={`/${(r.category || 'news').toLowerCase()}/${r.slug}`}
                          className="cat-two-post-link"
                        >
                          {r.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="cat-two-ad-section">
                <img src="/site-assets/images/newsflashpro.jpeg" alt="Advertisement" className="cat-two-ad-placeholder" />
              </div>

              <div className="cat-two-tags-section-sidebar">
                <h2 className="cat-two-tags-title">TAG</h2>
                <div className="cat-two-tags-cloud">
                  <Link title="Home" href="/" className="cat-two-tag-button">Home</Link>
                  {KNOWN_CATEGORIES.map((c) => (
                    <Link
                      key={c}
                      title={c}
                      href={`/${c}`}
                      className="cat-two-tag-button"
                    >
                      {c === 'us' ? 'U.S' : c.charAt(0).toUpperCase() + c.slice(1)}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>

      <Footer />
    </main>
  );
}
