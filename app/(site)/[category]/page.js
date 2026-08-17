import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '../_components/Header';
import Footer from '../_components/Footer';
import NewsletterForm from '../_components/NewsletterForm';
import { publicApi } from '../../../apis/publicApi';

const KNOWN_CATEGORIES = [
  'world', 'us', 'business', 'finance', 'entertainment', 'technology', 'politics', 'sports',
];

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  const slug = category.toLowerCase();

  if (!KNOWN_CATEGORIES.includes(slug)) {
    notFound();
  }

  const label = slug === 'us' ? 'U.S' : slug.charAt(0).toUpperCase() + slug.slice(1);

  const [articles, recent, pageConfig] = await Promise.all([
    publicApi.getArticles({ category: slug }),
    publicApi.getArticles({ limit: 4 }),
    publicApi.getPageBuilder('category'),
  ]);

  const headerCfg = pageConfig.header || {};
  const listingCfg = pageConfig.listing || {};
  const widgetsCfg = pageConfig.widgets || [];
  const font = pageConfig.font || {};
  const layout = pageConfig.layout || 'Grid';

  const showDescription = headerCfg.showDescription !== false;
  const showArticleCount = headerCfg.showArticleCount !== false;
  const showExcerpt = listingCfg.showExcerpt !== false;
  const showAuthor = !!listingCfg.showAuthor;
  const showTag = listingCfg.showTag !== false;

  const widgetEnabled = (name) => {
    const w = widgetsCfg.find((x) => x.name === name);
    return w ? w.enabled !== false : true;
  };
  const showPopularWidget = widgetEnabled('Popular Posts');
  const showTagsWidget = widgetEnabled('Tags Cloud');
  const showNewsletterWidget = widgetEnabled('Newsletter Signup');

  const pageStyle = font.family ? { fontFamily: font.family } : {};

  // Layout-driven structure, matching the 6 options in the Category Page Builder:
  // - Grid: image cards in a 3-col grid, no sidebar
  // - List: original full-width stacked cards (default), with sidebar
  // - Grid + Sidebar: same image-card grid as Grid, but with sidebar shown
  // - Masonry: same grid, image heights vary for a staggered look
  // - Magazine Mix: first article shown large/featured, rest in a smaller grid
  // - Compact List: dense text-only rows, no images, no sidebar
  const hasSidebar = layout === 'Grid + Sidebar' || layout === 'List';
  const isGrid = layout === 'Grid' || layout === 'Grid + Sidebar' || layout === 'Masonry';
  const isMasonry = layout === 'Masonry';
  const isMagazine = layout === 'Magazine Mix';
  const isCompact = layout === 'Compact List';
  const containerClass = hasSidebar ? 'cat-two-container' : 'cat-two-container no-sidebar';

  return (
    <main>
      <Header activePath={`/${slug}`} />

      <div className="cat-one-container" style={pageStyle}>
        <div className="cat-one-left-section">
          {showArticleCount && <div className="cat-one-posts-label">{articles.length} Posts On This Category</div>}
          <h1 className="cat-one-title">{headerCfg.title || label}</h1>
        </div>
        {showDescription && (
          <div className="cat-one-right-section">
            <h2 className="cat-one-heading">About This Category</h2>
            <p className="cat-one-description">
              {headerCfg.description || `Latest ${label} news, analysis, and in-depth reporting from The Capitalism Blog.`}
            </p>
          </div>
        )}
      </div>

      <div className={containerClass} style={pageStyle}>
        <div className="cat-col">
          {articles.length === 0 && (
            <p style={{ padding: '2rem 0' }}>No articles published in this category yet.</p>
          )}

          {isCompact ? (
            <div className="cat-two-recent-posts" style={{ maxWidth: 850 }}>
              <ul className="cat-two-posts-list">
                {articles.map((article) => (
                  <li className="cat-two-post-item" key={article.id}>
                    <Link title={article.title} href={`/${slug}/${article.slug}`} className="cat-two-post-link">
                      {article.title}
                    </Link>
                    <span className="cat-two-date" style={{ marginLeft: 8 }}>&middot; {formatDate(article.date)}</span>
                    {showAuthor && article.author && (
                      <span className="cat-two-date"> &middot; By {article.author}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ) : isMagazine && articles.length > 0 ? (
            <>
              <Link
                href={`/${slug}/${articles[0].slug}`}
                title={articles[0].title}
                className="ne-hero"
                style={{ display: 'block', marginBottom: 26 }}
              >
                {articles[0].image && <img src={articles[0].image} alt={articles[0].title} className="ne-hero-img" />}
                {showTag && <span className="ne-hero-cat">{label}</span>}
                <h2 className="ne-hero-title">{articles[0].title}</h2>
                {showExcerpt && <p className="ne-hero-excerpt">{articles[0].excerpt}</p>}
              </Link>
              {articles.length > 1 && (
                <div className="ne-cat-grid">
                  {articles.slice(1).map((article) => (
                    <Link title={article.title} href={`/${slug}/${article.slug}`} className="ne-cat-item" key={article.id}>
                      {article.image && <img src={article.image} alt={article.title} className="ne-cat-item-img" />}
                      <p className="ne-cat-item-title">{article.title}</p>
                    </Link>
                  ))}
                </div>
              )}
            </>
          ) : isGrid ? (
            <div className="ne-cat-grid">
              {articles.map((article, i) => (
                <Link title={article.title} href={`/${slug}/${article.slug}`} className="ne-cat-item" key={article.id}>
                  {article.image && (
                    <img
                      src={article.image}
                      alt={article.title}
                      className="ne-cat-item-img"
                      style={isMasonry ? { aspectRatio: (i % 3 === 0) ? '4/5' : (i % 3 === 1) ? '1/1' : '16/10' } : undefined}
                    />
                  )}
                  <p className="ne-cat-item-title">{article.title}</p>
                  {showExcerpt && <p style={{ fontSize: 12.5, color: '#777', marginTop: 4 }}>{article.excerpt}</p>}
                </Link>
              ))}
            </div>
          ) : (
            articles.map((article) => (
              <div className="cat-two-main-content" key={article.id}>
                <div className="cat-two-meta">
                  <div className="cat-two-meta-left">
                    <span className="cat-two-date">{formatDate(article.date)}</span>
                    {showTag && (
                      <Link title="The Capitalism Blog | Global Business & Finance News Today" href={`/${slug}`} className="cat-two-category">
                        {label}
                      </Link>
                    )}
                    {showAuthor && article.author && (
                      <span className="cat-two-date"> &middot; By {article.author}</span>
                    )}
                  </div>
                </div>

                <h2 className="cat-two-title">
                  <Link title={article.title} href={`/${slug}/${article.slug}`}>{article.title}</Link>
                </h2>

                <div className="cat-two-content-wrapper">
                  {article.image && (
                    <div className="cat-two-featured-image">
                      <img src={article.image} alt={article.title} className="cat-two-image" />
                    </div>
                  )}
                  {showExcerpt && (
                    <div className="cat-two-excerpt">
                      <p>{article.excerpt}</p>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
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

            {showPopularWidget && recent.length > 0 && (
              <div className="cat-two-recent-posts">
                <h2 className="cat-two-sidebar-title">RECENT POST</h2>
                <ul className="cat-two-posts-list">
                  {recent.map((r, ri) => (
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

            {showTagsWidget && (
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
            )}

            {showNewsletterWidget && (
              <div className="cat-two-tags-section-sidebar">
                <h2 className="cat-two-tags-title">NEWSLETTER</h2>
                <p style={{ fontSize: 13, color: '#777', marginBottom: 10 }}>Get the latest {label} news in your inbox.</p>
                <NewsletterForm source="sidebar" buttonText="Join" />
              </div>
            )}
          </div>
          </aside>
        )}
      </div>

      <Footer />
    </main>
  );
}
