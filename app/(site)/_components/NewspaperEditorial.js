import Link from 'next/link';
import { publicApi } from '../../../apis/publicApi';

function catHref(category) {
  return `/${(category || 'news').toLowerCase()}`;
}

function articleHref(a) {
  return `/${(a.category || 'news').toLowerCase()}/${a.slug}`;
}

// Cycles through a pool without repeating until it runs out, then reuses
// from the start — keeps every section filled even with few real articles.
function takeFrom(pool, start, count) {
  if (!pool.length) return [];
  const out = [];
  for (let i = 0; i < count; i += 1) {
    out.push(pool[(start + i) % pool.length]);
  }
  return out;
}

export default async function NewspaperEditorial({ data = {} }) {
  const allArticles = await publicApi.getArticles({ limit: 40 });
  let cursor = 0;

  const topStoriesCount = data.topStoriesCount || 4;
  const topStories = data.showTopStories !== false ? takeFrom(allArticles, cursor, topStoriesCount) : [];
  cursor += topStories.length;

  const leftCount = data.leftSidebarCount || 4;
  const leftStories = data.showLeftSidebar !== false ? takeFrom(allArticles, cursor, leftCount) : [];
  cursor += leftStories.length;

  const heroArticle = data.showCenterHero !== false ? takeFrom(allArticles, cursor, 1)[0] : null;
  if (heroArticle) cursor += 1;

  const centerSections = (data.centerSections || []).filter(function (s) { return s.visible !== false && s.category; });
  const centerSectionsWithArticles = centerSections.map(function (s) {
    const filtered = allArticles.filter(function (a) {
      return (a.category || '').toLowerCase() === s.category.toLowerCase();
    });
    const pool = filtered.length ? filtered : allArticles;
    const items = takeFrom(pool, cursor, s.count || 3);
    cursor += items.length;
    return { category: s.category, items };
  });

  const rightCount = data.rightSidebarCount || 5;
  const rightItems = data.showRightSidebar !== false ? takeFrom(allArticles, cursor, rightCount) : [];

  if (!allArticles.length) {
    return (
      <div className="cat-two-container" style={{ padding: '3rem 1rem', textAlign: 'center' }}>
        <p>No articles published yet. Add some in the admin panel to see them here.</p>
      </div>
    );
  }

  return (
    <div className="ne-container">
      {topStories.length > 0 && (
        <div className="ne-top-stories">
          <div className="ne-section-heading">
            <h2>{data.topStoriesTitle || 'FEATURED STORIES'}</h2>
            <div className="ne-heading-line"></div>
          </div>
          <div className="ne-top-grid">
            {topStories.map(function (a, i) {
              return (
                <Link title={a.title} href={articleHref(a)} className="ne-top-card" key={i + '-' + (a.id || 'x')}>
                  {a.image && <img src={a.image} alt={a.title} className="ne-top-card-img" />}
                  <span className="ne-top-card-cat">{a.category}</span>
                  <p className="ne-top-card-title">{a.title}</p>
                  <p className="ne-top-card-excerpt">{a.excerpt}</p>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <div className="ne-columns">
        {leftStories.length > 0 && (
          <aside className="ne-left-col">
            <div className="ne-section-heading small">
              <h3>{data.leftSidebarTitle || 'MORE STORIES'}</h3>
            </div>
            {leftStories.map(function (a, i) {
              return (
                <Link title={a.title} href={articleHref(a)} className="ne-left-item" key={i + '-' + (a.id || 'x')}>
                  {a.image && <img src={a.image} alt={a.title} className="ne-left-item-img" />}
                  <div>
                    <span className="ne-left-item-cat">{a.category}</span>
                    <p className="ne-left-item-title">{a.title}</p>
                  </div>
                </Link>
              );
            })}
          </aside>
        )}

        <div className="ne-center-col">
          {heroArticle && (
            <Link title={heroArticle.title} href={articleHref(heroArticle)} className="ne-hero">
              {heroArticle.image && <img src={heroArticle.image} alt={heroArticle.title} className="ne-hero-img" />}
              <span className="ne-hero-cat">{heroArticle.category}</span>
              <h2 className="ne-hero-title">{heroArticle.title}</h2>
              <p className="ne-hero-excerpt">{heroArticle.excerpt}</p>
              {heroArticle.author && (
                <div className="ne-hero-meta">By {heroArticle.author}{heroArticle.date ? ` \u00b7 ${heroArticle.date}` : ''}</div>
              )}
            </Link>
          )}

          {centerSectionsWithArticles.map(function (section, si) {
            if (!section.items.length) return null;
            return (
              <div className="ne-cat-section" key={si}>
                <div className="ne-section-heading small">
                  <h3><Link title={section.category} href={catHref(section.category)}>{section.category}</Link></h3>
                </div>
                <div className="ne-cat-grid">
                  {section.items.map(function (a, i) {
                    return (
                      <Link title={a.title} href={articleHref(a)} className="ne-cat-item" key={i + '-' + (a.id || 'x')}>
                        {a.image && <img src={a.image} alt={a.title} className="ne-cat-item-img" />}
                        <p className="ne-cat-item-title">{a.title}</p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {rightItems.length > 0 && (
          <aside className="ne-right-col">
            <div className="ne-section-heading small">
              <h3>{data.rightSidebarTitle || 'TRENDING NOW'}</h3>
            </div>
            {rightItems.map(function (a, i) {
              return (
                <Link title={a.title} href={articleHref(a)} className="ne-right-item" key={i + '-' + (a.id || 'x')}>
                  <span className="ne-right-item-num">{i + 1}</span>
                  <p className="ne-right-item-title">{a.title}</p>
                </Link>
              );
            })}
          </aside>
        )}
      </div>
    </div>
  );
}
