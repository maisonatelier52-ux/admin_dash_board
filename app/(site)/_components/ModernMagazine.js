import Link from 'next/link';
import { publicApi } from '../../../apis/publicApi';
import NewsletterForm from './NewsletterForm';

function articleHref(a) {
  return `/${(a.category || 'news').toLowerCase()}/${a.slug}`;
}

function takeFrom(pool, start, count) {
  if (!pool.length) return [];
  const out = [];
  for (let i = 0; i < count; i += 1) {
    out.push(pool[(start + i) % pool.length]);
  }
  return out;
}

export default async function ModernMagazine({ data = {} }) {
  const allArticles = await publicApi.getArticles({ limit: 40 });

  if (!allArticles.length) {
    return (
      <div className="cat-two-container" style={{ padding: '3rem 1rem', textAlign: 'center' }}>
        <p>No articles published yet. Add some in the admin panel to see them here.</p>
      </div>
    );
  }

  let cursor = 0;

  // Hero: most recent article, optionally filtered to a chosen category.
  const heroPool = data.heroCategory
    ? allArticles.filter(function (a) { return (a.category || '').toLowerCase() === data.heroCategory.toLowerCase(); })
    : allArticles;
  const hero = data.heroEnabled !== false ? (heroPool[0] || allArticles[0]) : null;

  const topStoriesCount = data.topStoriesCount || 4;
  const topStories = data.topStoriesEnabled !== false ? takeFrom(allArticles, cursor, topStoriesCount) : [];
  cursor += topStories.length;

  const trending = data.showTrendingWidget !== false ? takeFrom(allArticles, cursor, 5) : [];
  const popular = data.showPopularWidget !== false ? takeFrom(allArticles, cursor + 2, 5) : [];

  const latestLimit = data.latestNewsLimit || 8;
  const latestNews = data.latestNewsEnabled !== false ? takeFrom(allArticles, cursor + 4, latestLimit) : [];
  cursor += latestNews.length;

  const editorsPicksCount = data.editorsPicksCount || 3;
  const editorsPicks = data.editorsPicksEnabled !== false ? takeFrom(allArticles, cursor, editorsPicksCount) : [];
  cursor += editorsPicks.length;

  const categorySections = (data.categoryGridCategories || [])
    .filter(function (s) { return s.visible !== false && s.category; })
    .map(function (s) {
      const filtered = allArticles.filter(function (a) {
        return (a.category || '').toLowerCase() === s.category.toLowerCase();
      });
      const pool = filtered.length ? filtered : allArticles;
      const items = takeFrom(pool, cursor, s.count || 4);
      cursor += items.length;
      return { category: s.category, items };
    });

  return (
    <div className="mm-container">
      {hero && (
        <Link title={hero.title} href={articleHref(hero)} className="mm-hero">
          {hero.image && <img src={hero.image} alt={hero.title} className="mm-hero-img" />}
          <div className="mm-hero-overlay">
            <span className="mm-hero-cat">{hero.category}</span>
            <h1 className="mm-hero-title">{hero.title}</h1>
            <p className="mm-hero-desc">{hero.excerpt}</p>
          </div>
        </Link>
      )}

      <div className="mm-body">
        <div className="mm-main">
          {topStories.length > 0 && (
            <div className="mm-section">
              <div className="mm-section-heading"><h2>{data.topStoriesTitle || 'Top Stories'}</h2></div>
              <div className="mm-top-grid">
                {topStories.map(function (a, i) {
                  return (
                    <Link title={a.title} href={articleHref(a)} className="mm-top-card" key={i + '-' + (a.id || 'x')}>
                      {a.image && <img src={a.image} alt={a.title} className="mm-top-card-img" />}
                      <span className="mm-top-card-cat">{a.category}</span>
                      <p className="mm-top-card-title">{a.title}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {latestNews.length > 0 && (
            <div className="mm-section">
              <div className="mm-section-heading"><h2>{data.latestNewsTitle || 'Latest News'}</h2></div>
              <div className="mm-list">
                {latestNews.map(function (a, i) {
                  return (
                    <Link title={a.title} href={articleHref(a)} className="mm-list-item" key={i + '-' + (a.id || 'x')}>
                      {a.image && <img src={a.image} alt={a.title} className="mm-list-item-img" />}
                      <div>
                        <span className="mm-list-item-cat">{a.category}</span>
                        <p className="mm-list-item-title">{a.title}</p>
                        <p className="mm-list-item-excerpt">{a.excerpt}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {editorsPicks.length > 0 && (
            <div className="mm-section">
              <div className="mm-section-heading"><h2>{data.editorsPicksTitle || "Editor's Picks"}</h2></div>
              <div className="mm-top-grid">
                {editorsPicks.map(function (a, i) {
                  return (
                    <Link title={a.title} href={articleHref(a)} className="mm-top-card" key={i + '-' + (a.id || 'x')}>
                      {a.image && <img src={a.image} alt={a.title} className="mm-top-card-img" />}
                      <span className="mm-top-card-cat">{a.category}</span>
                      <p className="mm-top-card-title">{a.title}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {categorySections.map(function (section, si) {
            if (!section.items.length) return null;
            return (
              <div className="mm-section" key={si}>
                <div className="mm-section-heading">
                  <h2><Link title={section.category} href={`/${section.category.toLowerCase()}`}>{section.category}</Link></h2>
                </div>
                <div className="mm-top-grid">
                  {section.items.map(function (a, i) {
                    return (
                      <Link title={a.title} href={articleHref(a)} className="mm-top-card" key={i + '-' + (a.id || 'x')}>
                        {a.image && <img src={a.image} alt={a.title} className="mm-top-card-img" />}
                        <p className="mm-top-card-title">{a.title}</p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <aside className="mm-sidebar">
          {trending.length > 0 && (
            <div className="mm-widget">
              <h3 className="mm-widget-title">Trending Now</h3>
              {trending.map(function (a, i) {
                return (
                  <Link title={a.title} href={articleHref(a)} className="mm-widget-item" key={i + '-' + (a.id || 'x')}>
                    {a.image && <img src={a.image} alt="" className="mm-widget-item-img" />}
                    <p className="mm-widget-item-title">{a.title}</p>
                  </Link>
                );
              })}
            </div>
          )}

          {popular.length > 0 && (
            <div className="mm-widget">
              <h3 className="mm-widget-title">Popular Articles</h3>
              {popular.map(function (a, i) {
                return (
                  <Link title={a.title} href={articleHref(a)} className="mm-widget-numbered-item" key={i + '-' + (a.id || 'x')}>
                    <span className="mm-widget-num">{i + 1}</span>
                    <p className="mm-widget-item-title">{a.title}</p>
                  </Link>
                );
              })}
            </div>
          )}

          {data.showNewsletterWidget !== false && (
            <div className="mm-widget mm-newsletter-widget">
              <h3 className="mm-widget-title">Stay updated</h3>
              <p>Get the latest news and insights.</p>
              <NewsletterForm
                source="sidebar"
                formClassName=""
                inputClassName="mm-newsletter-input"
                buttonClassName="mm-newsletter-btn"
                placeholder="Your email"
                buttonText="Subscribe"
              />
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
