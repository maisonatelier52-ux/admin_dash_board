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

export default async function DarkNews({ data = {} }) {
  const allArticles = await publicApi.getArticles({ limit: 40 });

  if (!allArticles.length) {
    return (
      <div className="dn-container" style={{ padding: '3rem 1rem', textAlign: 'center' }}>
        <p>No articles published yet. Add some in the admin panel to see them here.</p>
      </div>
    );
  }

  let cursor = 0;

  const heroArticle = data.heroEnabled !== false ? takeFrom(allArticles, cursor, 1)[0] : null;
  if (heroArticle) cursor += 1;

  const trendingCount = data.trendingCount || 5;
  const trending = data.showTrendingWidget !== false ? takeFrom(allArticles, cursor, trendingCount) : [];
  cursor += trending.length;

  const featuredCount = data.featuredStoriesCount || 4;
  const featured = data.featuredStoriesEnabled !== false ? takeFrom(allArticles, cursor, featuredCount) : [];
  cursor += featured.length;

  const latestLimit = data.latestNewsLimit || 6;
  const latestNews = data.latestNewsEnabled !== false ? takeFrom(allArticles, cursor, latestLimit) : [];
  cursor += latestNews.length;

  const mostReadCount = data.mostReadCount || 5;
  const mostRead = data.mostReadEnabled !== false ? takeFrom(allArticles, cursor, mostReadCount) : [];
  cursor += mostRead.length;

  const choiceCount = data.editorsChoiceCount || 4;
  const editorsChoice = data.editorsChoiceEnabled !== false ? takeFrom(allArticles, cursor, choiceCount) : [];
  cursor += editorsChoice.length;

  const blockEntries = data.categoryBlocksEnabled !== false ? (data.categoryBlocks || []).filter(function (c) { return c.category; }) : [];
  const categoryBlocks = blockEntries.map(function (c) {
    const filtered = allArticles.filter(function (a) { return (a.category || '').toLowerCase() === c.category.toLowerCase(); });
    const pool = filtered.length ? filtered : allArticles;
    const items = takeFrom(pool, cursor, c.count || 2);
    cursor += items.length;
    return { category: c.category, items: items };
  });

  const latestGridLimit = data.latestGridLimit || 6;
  const latestGrid = data.latestGridEnabled !== false ? takeFrom(allArticles, cursor, latestGridLimit) : [];

  return (
    <div className="dn-container">
      {heroArticle && (
        <Link title={heroArticle.title} href={articleHref(heroArticle)} className="dn-hero">
          <div
            className="dn-hero-bg"
            style={heroArticle.image ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.75)), url(${heroArticle.image})` } : {}}
          >
            <span className="dn-hero-cat">{data.heroCategory || heroArticle.category}</span>
            <h1 className="dn-hero-title">{data.heroHeadline || heroArticle.title}</h1>
            {(data.heroDescription || heroArticle.excerpt) && (
              <p className="dn-hero-desc">{data.heroDescription || heroArticle.excerpt}</p>
            )}
          </div>
        </Link>
      )}

      <div className="dn-body">
        <div className="dn-main">
          {featured.length > 0 && (
            <div className="dn-section">
              <div className="dn-section-head"><h2>{data.featuredStoriesTitle || 'Featured Stories'}</h2></div>
              <div className="dn-featured-grid" style={{ gridTemplateColumns: `repeat(${Math.min(featured.length, 4)}, 1fr)` }}>
                {featured.map(function (a, i) {
                  return (
                    <Link title={a.title} href={articleHref(a)} className="dn-card" key={i + '-' + (a.id || 'x')}>
                      {a.image && <img src={a.image} alt={a.title} />}
                      <span className="dn-card-cat">{a.category}</span>
                      <p className="dn-card-title">{a.title}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {latestNews.length > 0 && (
            <div className="dn-section">
              <div className="dn-section-head"><h2>{data.latestNewsTitle || 'Latest News'}</h2></div>
              <div className="dn-list">
                {latestNews.map(function (a, i) {
                  return (
                    <Link title={a.title} href={articleHref(a)} className="dn-list-item" key={i + '-' + (a.id || 'x')}>
                      {a.image && <img src={a.image} alt={a.title} />}
                      <div>
                        <span className="dn-list-item-cat">{a.category}</span>
                        <p className="dn-list-item-title">{a.title}</p>
                        <p className="dn-list-item-excerpt">{a.excerpt}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {editorsChoice.length > 0 && (
            <div className="dn-section">
              <div className="dn-section-head"><h2>{data.editorsChoiceTitle || 'Editor\u2019s Choice'}</h2></div>
              <div className="dn-featured-grid" style={{ gridTemplateColumns: `repeat(${Math.min(editorsChoice.length, 4)}, 1fr)` }}>
                {editorsChoice.map(function (a, i) {
                  return (
                    <Link title={a.title} href={articleHref(a)} className="dn-card" key={i + '-' + (a.id || 'x')}>
                      {a.image && <img src={a.image} alt={a.title} />}
                      <span className="dn-card-cat">{a.category}</span>
                      <p className="dn-card-title">{a.title}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {categoryBlocks.map(function (section, si) {
            if (!section.items.length) return null;
            return (
              <div className="dn-section" key={si}>
                <div className="dn-section-head"><h2>{section.category}</h2></div>
                <div className="dn-featured-grid" style={{ gridTemplateColumns: `repeat(${Math.min(section.items.length, 3)}, 1fr)` }}>
                  {section.items.map(function (a, i) {
                    return (
                      <Link title={a.title} href={articleHref(a)} className="dn-card" key={i + '-' + (a.id || 'x')}>
                        {a.image && <img src={a.image} alt={a.title} />}
                        <p className="dn-card-title">{a.title}</p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {latestGrid.length > 0 && (
            <div className="dn-section">
              <div className="dn-section-head"><h2>{data.latestGridTitle || 'Latest Articles'}</h2></div>
              <div className="dn-featured-grid" style={{ gridTemplateColumns: `repeat(${data.latestGridColumns || 3}, 1fr)` }}>
                {latestGrid.map(function (a, i) {
                  return (
                    <Link title={a.title} href={articleHref(a)} className="dn-card" key={i + '-' + (a.id || 'x')}>
                      {a.image && <img src={a.image} alt={a.title} />}
                      <p className="dn-card-title">{a.title}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {data.newsletterEnabled !== false && (
            <div className="dn-newsletter">
              <h2>{data.newsletterHeading || 'Stay ahead of the story'}</h2>
              <p>{data.newsletterSubheading || 'Subscribe for the headlines that matter.'}</p>
              <NewsletterForm
                source="sidebar"
                formClassName="dn-newsletter-form"
                inputClassName=""
                buttonClassName=""
                placeholder="Your email"
                buttonText="Subscribe"
              />
            </div>
          )}
        </div>

        <aside className="dn-sidebar">
          {trending.length > 0 && (
            <div className="dn-widget">
              <h3>{data.trendingTitle || 'Trending Now'}</h3>
              {trending.map(function (a, i) {
                return (
                  <Link title={a.title} href={articleHref(a)} className="dn-widget-item" key={i + '-' + (a.id || 'x')}>
                    <span className="dn-widget-num">{i + 1}</span>
                    <p>{a.title}</p>
                  </Link>
                );
              })}
            </div>
          )}

          {mostRead.length > 0 && (
            <div className="dn-widget">
              <h3>{data.mostReadTitle || 'Most Read'}</h3>
              {mostRead.map(function (a, i) {
                return (
                  <Link title={a.title} href={articleHref(a)} className="dn-widget-item" key={i + '-' + (a.id || 'x')}>
                    <span className="dn-widget-num">{i + 1}</span>
                    <p>{a.title}</p>
                  </Link>
                );
              })}
            </div>
          )}

          {data.showNewsletterWidget !== false && (
            <div className="dn-widget dn-widget-newsletter">
              <h3>Stay informed</h3>
              <p>Stay updated with the latest breaking news.</p>
              <NewsletterForm
                source="sidebar"
                formClassName=""
                inputClassName=""
                buttonClassName=""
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
