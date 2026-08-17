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

export default async function MasonryEditorial({ data = {} }) {
  const allArticles = await publicApi.getArticles({ limit: 40 });

  if (!allArticles.length) {
    return (
      <div className="mz-container" style={{ padding: '3rem 1rem', textAlign: 'center' }}>
        <p>No articles published yet. Add some in the admin panel to see them here.</p>
      </div>
    );
  }

  let cursor = 0;

  const heroCount = data.heroMasonryCount || 5;
  const heroItems = data.heroEnabled !== false ? takeFrom(allArticles, cursor, heroCount) : [];
  cursor += heroItems.length;

  const picksCount = data.editorsPicksCount || 3;
  const editorsPicks = data.editorsPicksEnabled !== false ? takeFrom(allArticles, cursor, picksCount) : [];
  cursor += editorsPicks.length;

  const latestLimit = data.latestNewsLimit || 6;
  const latestNews = data.latestNewsEnabled !== false ? takeFrom(allArticles, cursor, latestLimit) : [];
  cursor += latestNews.length;

  const trendingCount = data.trendingCount || 5;
  const trending = data.showTrendingWidget !== false ? takeFrom(allArticles, cursor, trendingCount) : [];
  cursor += trending.length;

  const moreLimit = data.moreNewsLimit || 6;
  const moreNews = data.moreNewsEnabled !== false ? takeFrom(allArticles, cursor, moreLimit) : [];
  cursor += moreNews.length;

  const catEntries = data.categoryGridEnabled !== false ? (data.categoryGridCategories || []).filter(function (c) { return c.category; }) : [];
  const categoryGrid = catEntries.map(function (c) {
    const filtered = allArticles.filter(function (a) { return (a.category || '').toLowerCase() === c.category.toLowerCase(); });
    const pool = filtered.length ? filtered : allArticles;
    const items = takeFrom(pool, cursor, c.count || 3);
    cursor += items.length;
    return { category: c.category, items: items };
  });

  const trendingStoriesCount = data.trendingStoriesCount || 6;
  const trendingStories = data.trendingStoriesEnabled !== false ? takeFrom(allArticles, cursor, trendingStoriesCount) : [];

  const authorNames = data.featuredAuthorsEnabled !== false
    ? Array.from(new Set(allArticles.map(function (a) { return a.author; }).filter(Boolean))).slice(0, 4)
    : [];

  return (
    <div className="mz-container">
      {heroItems.length > 0 && (
        <div className="mz-hero-masonry">
          {heroItems[0] && (
            <Link title={heroItems[0].title} href={articleHref(heroItems[0])} className="mz-hero-main">
              <div
                className="mz-hero-main-bg"
                style={heroItems[0].image ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.15),rgba(0,0,0,0.75)), url(${heroItems[0].image})` } : {}}
              >
                <span className="mz-hero-cat">{data.heroCategory || heroItems[0].category}</span>
                <h1 className="mz-hero-title">{data.heroHeadline || heroItems[0].title}</h1>
                {(data.heroDescription || heroItems[0].excerpt) && (
                  <p className="mz-hero-desc">{data.heroDescription || heroItems[0].excerpt}</p>
                )}
              </div>
            </Link>
          )}
          <div className="mz-hero-side">
            {heroItems.slice(1).map(function (a, i) {
              return (
                <Link title={a.title} href={articleHref(a)} className="mz-hero-side-item" key={i + '-' + (a.id || 'x')}>
                  <div
                    className="mz-hero-side-bg"
                    style={a.image ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.1),rgba(0,0,0,0.7)), url(${a.image})` } : {}}
                  >
                    <span className="mz-hero-side-cat">{a.category}</span>
                    <p className="mz-hero-side-title">{a.title}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <div className="mz-body">
        <div className="mz-main">
          {editorsPicks.length > 0 && (
            <div className="mz-section">
              <div className="mz-section-head"><h2>{data.editorsPicksTitle || 'Editor\u2019s Picks'}</h2></div>
              <div className="mz-picks-grid" style={{ gridTemplateColumns: `repeat(${Math.min(editorsPicks.length, 3)}, 1fr)` }}>
                {editorsPicks.map(function (a, i) {
                  return (
                    <Link title={a.title} href={articleHref(a)} className="mz-card" key={i + '-' + (a.id || 'x')}>
                      {a.image && <img src={a.image} alt={a.title} />}
                      <span className="mz-card-cat">{a.category}</span>
                      <p className="mz-card-title">{a.title}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {latestNews.length > 0 && (
            <div className="mz-section">
              <div className="mz-section-head"><h2>{data.latestNewsTitle || 'Latest News'}</h2></div>
              <div className="mz-list">
                {latestNews.map(function (a, i) {
                  return (
                    <Link title={a.title} href={articleHref(a)} className="mz-list-item" key={i + '-' + (a.id || 'x')}>
                      {a.image && <img src={a.image} alt={a.title} />}
                      <div>
                        <span className="mz-list-item-cat">{a.category}</span>
                        <p className="mz-list-item-title">{a.title}</p>
                        <p className="mz-list-item-excerpt">{a.excerpt}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {moreNews.length > 0 && (
            <div className="mz-section">
              <div className="mz-section-head"><h2>{data.moreNewsTitle || 'More News'}</h2></div>
              <div className="mz-masonry-grid">
                {moreNews.map(function (a, i) {
                  return (
                    <Link title={a.title} href={articleHref(a)} className="mz-card" key={i + '-' + (a.id || 'x')}>
                      {a.image && <img src={a.image} alt={a.title} />}
                      <span className="mz-card-cat">{a.category}</span>
                      <p className="mz-card-title">{a.title}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {categoryGrid.map(function (section, si) {
            if (!section.items.length) return null;
            return (
              <div className="mz-section" key={si}>
                <div className="mz-section-head"><h2>{section.category}</h2></div>
                <div className="mz-masonry-grid">
                  {section.items.map(function (a, i) {
                    return (
                      <Link title={a.title} href={articleHref(a)} className="mz-card" key={i + '-' + (a.id || 'x')}>
                        {a.image && <img src={a.image} alt={a.title} />}
                        <p className="mz-card-title">{a.title}</p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {data.newsletterEnabled !== false && (
            <div className="mz-newsletter">
              <h2>{data.newsletterHeading || 'Never miss a story'}</h2>
              <p>{data.newsletterSubheading || 'Get curated headlines delivered to your inbox.'}</p>
              <NewsletterForm
                source="sidebar"
                formClassName="mz-newsletter-form"
                inputClassName=""
                buttonClassName=""
                placeholder="Your email"
                buttonText="Subscribe"
              />
            </div>
          )}
        </div>

        <aside className="mz-sidebar">
          {trending.length > 0 && (
            <div className="mz-widget">
              <h3>{data.trendingTitle || 'Trending Stories'}</h3>
              {trending.map(function (a, i) {
                return (
                  <Link title={a.title} href={articleHref(a)} className="mz-widget-item" key={i + '-' + (a.id || 'x')}>
                    {a.image && <img src={a.image} alt={a.title} />}
                    <p>{a.title}</p>
                  </Link>
                );
              })}
            </div>
          )}

          {trendingStories.length > 0 && (
            <div className="mz-widget">
              <h3>{data.trendingStoriesTitle || 'Trending Stories'}</h3>
              {trendingStories.map(function (a, i) {
                return (
                  <Link title={a.title} href={articleHref(a)} className="mz-widget-item numbered" key={i + '-' + (a.id || 'x')}>
                    <span className="mz-widget-num">{i + 1}</span>
                    <p>{a.title}</p>
                  </Link>
                );
              })}
            </div>
          )}

          {authorNames.length > 0 && (
            <div className="mz-widget">
              <h3>{data.featuredAuthorsTitle || 'Featured Authors'}</h3>
              {authorNames.map(function (name, i) {
                return (
                  <div className="mz-author-item" key={i}>
                    <span className="mz-author-avatar">{name.charAt(0)}</span>
                    <p>{name}</p>
                  </div>
                );
              })}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
