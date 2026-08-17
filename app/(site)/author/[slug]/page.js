import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '../../_components/Header';
import Footer from '../../_components/Footer';
import { publicApi } from '../../../../apis/publicApi';

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function readingTime(content) {
  const words = String(content || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function BioBlock({ author, showJob, showArticleCount, showJoinedDate, postsCount, showVerified, showBioText, socialCfg }) {
  return (
    <div className="detail-2-author-info">
      <div className="detail-2-author-date">
        {showJob && (author.role || 'Author')}
        {showArticleCount && (showJob ? ` / Published posts: ${postsCount}` : `Published posts: ${postsCount}`)}
        {showJoinedDate && ' / Joined 2026'}
      </div>
      <h3 className="detail-2-author-name">
        <span className="detail-2-author-name-link">
          {author.name}
          {showVerified && <span title="Verified" style={{ marginLeft: 6, color: '#18448a' }}>&#10003;</span>}
        </span>
      </h3>
      {showBioText && author.bio && <p className="detail-2-author-bio">{author.bio}</p>}
      {socialCfg.links && socialCfg.links.length > 0 && (
        <div className="detail-2-author-social">
          {socialCfg.links.map((s, i) => (
            <a key={i} href={s.url} target="_blank" rel="noreferrer" className="detail-2-social-link" title={s.platform}>
              {s.platform}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function PostCard({ post, showTag, showExcerpt }) {
  const catSlug = (post.category || 'news').toLowerCase();
  return (
    <Link title={post.title} href={`/${catSlug}/${post.slug}`} className="ne-cat-item">
      {post.image && <img src={post.image} alt={post.title} className="ne-cat-item-img" />}
      {showTag && <span className="ne-left-item-cat" style={{ display: 'block', marginBottom: 4 }}>{post.category}</span>}
      <p className="ne-cat-item-title">{post.title}</p>
      <div style={{ fontSize: 11.5, color: '#999', margin: '4px 0' }}>
        {formatDate(post.date)} &middot; {readingTime(post.content)} Mins
      </div>
      {showExcerpt && (
        <p style={{ fontSize: 12.5, color: '#777', lineHeight: 1.5, marginTop: 4 }}>{post.excerpt}</p>
      )}
    </Link>
  );
}

function PostListRow({ post, showTag, showExcerpt }) {
  const catSlug = (post.category || 'news').toLowerCase();
  return (
    <Link title={post.title} href={`/${catSlug}/${post.slug}`} className="ne-left-item">
      {post.image && <img src={post.image} alt={post.title} className="ne-left-item-img" />}
      <div>
        {showTag && <span className="ne-left-item-cat">{post.category}</span>}
        <p className="ne-left-item-title">{post.title}</p>
        {showExcerpt && (
          <p style={{ fontSize: 12, color: '#777', lineHeight: 1.4, marginTop: 3 }}>{post.excerpt}</p>
        )}
      </div>
    </Link>
  );
}

export default async function AuthorPage({ params }) {
  const { slug } = await params;

  const [author, pageConfig] = await Promise.all([
    publicApi.getAuthorBySlug(slug),
    publicApi.getPageBuilder('author'),
  ]);
  if (!author) {
    notFound();
  }

  const allArticles = await publicApi.getArticles({ limit: 100 });
  const posts = allArticles.filter(
    (a) => a.author && a.author.toLowerCase() === author.name.toLowerCase()
  );

  const bioCfg = pageConfig.bio || {};
  const listingCfg = pageConfig.listing || {};
  const socialCfg = pageConfig.social || { links: [] };
  const statsCfg = pageConfig.stats || [];
  const font = pageConfig.font || {};
  const layout = pageConfig.layout || 'Centered Bio + Grid';

  const showBioText = bioCfg.showBioText !== false;
  const showVerified = !!bioCfg.showVerified;
  const showJob = bioCfg.showJob !== false;
  const showExcerpt = listingCfg.showExcerpt !== false;
  const showTag = listingCfg.showTag !== false;

  const statEnabled = (name) => {
    const s = statsCfg.find((x) => x.name === name);
    return s ? s.enabled !== false : false;
  };
  const showArticleCount = statsCfg.length === 0 || statEnabled('Article Count');
  const showJoinedDate = statEnabled('Joined Date');

  const pageStyle = font.family ? { fontFamily: font.family } : {};

  const bioProps = {
    author, showJob, showArticleCount, showJoinedDate,
    postsCount: posts.length, showVerified, showBioText, socialCfg,
  };

  // ── Sidebar Bio + List / Sidebar Bio + Grid: bio in a left column, articles on the right ──
  if (layout === 'Sidebar Bio + List' || layout === 'Sidebar Bio + Grid') {
    const isGridVariant = layout === 'Sidebar Bio + Grid';
    return (
      <main>
        <Header activePath="/" />
        <div className="cat-two-container" style={pageStyle}>
          <aside className="cat-two-sidebar" style={{ order: -1 }}>
            <div className="sticky">
              <div className="detail-2-author-box" style={{ flexDirection: 'column', textAlign: 'center' }}>
                {author.image && (
                  <div className="detail-2-author-avatar" style={{ margin: '0 auto' }}>
                    <img src={author.image} alt={author.name} className="detail-2-avatar-image" />
                  </div>
                )}
                <BioBlock {...bioProps} />
              </div>
            </div>
          </aside>

          <div className="cat-col">
            <nav className="detail-nav" style={{ padding: '10px 0' }}>
              <Link title="Home" href="/" className="detail-nav-link">Home</Link>
              <span className="detail-nav-divider"> &gt; </span>
              <span className="detail-nav-link">Articles posted by {author.name}</span>
            </nav>

            {posts.length === 0 && <p style={{ padding: '2rem 0' }}>No published articles by {author.name} yet.</p>}

            {isGridVariant ? (
              <div className="ne-cat-grid" style={{ marginTop: 12 }}>
                {posts.map((post) => <PostCard key={post.id} post={post} showTag={showTag} showExcerpt={showExcerpt} />)}
              </div>
            ) : (
              <div className="ne-left-col" style={{ marginTop: 12 }}>
                {posts.map((post) => <PostListRow key={post.id} post={post} showTag={showTag} showExcerpt={showExcerpt} />)}
              </div>
            )}
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  // ── Minimal: single compact row, no big bio box ──────────────────────────
  if (layout === 'Minimal') {
    return (
      <main>
        <Header activePath="/" />
        <div className="detail-container" style={pageStyle}>
          <div className="detail-2-author-box" style={{ padding: '20px 0' }}>
            {author.image && (
              <div className="detail-2-author-avatar" style={{ width: 56 }}>
                <img src={author.image} alt={author.name} className="detail-2-avatar-image" style={{ width: 56, height: 56 }} />
              </div>
            )}
            <div className="detail-2-author-info">
              <h3 className="detail-2-author-name" style={{ fontSize: 18, margin: 0 }}>
                {author.name}
                {showVerified && <span title="Verified" style={{ marginLeft: 6, color: '#18448a' }}>&#10003;</span>}
              </h3>
              {showJob && <div className="detail-2-author-date">{author.role || 'Author'}</div>}
            </div>
          </div>

          <nav className="detail-nav" style={{ padding: '10px 0' }}>
            <Link title="Home" href="/" className="detail-nav-link">Home</Link>
            <span className="detail-nav-divider"> &gt; </span>
            <span className="detail-nav-link">Articles posted by {author.name}</span>
          </nav>

          <div className="ne-cat-grid" style={{ marginTop: 12 }}>
            {posts.length === 0 && <p style={{ padding: '2rem 0' }}>No published articles by {author.name} yet.</p>}
            {posts.map((post) => <PostCard key={post.id} post={post} showTag={showTag} showExcerpt={showExcerpt} />)}
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  // ── Card Style: whole bio wrapped in a bordered card ──────────────────────
  if (layout === 'Card Style') {
    return (
      <main>
        <Header activePath="/" />
        <div className="detail-container" style={pageStyle}>
          <div className="detail-2-author-box" style={{ border: '1px solid #e0e0e0', borderRadius: 6, padding: 24, margin: '24px 0' }}>
            {author.image && (
              <div className="detail-2-author-avatar">
                <img src={author.image} alt={author.name} className="detail-2-avatar-image" />
              </div>
            )}
            <BioBlock {...bioProps} />
          </div>

          <nav className="detail-nav" style={{ padding: '10px 0' }}>
            <Link title="Home" href="/" className="detail-nav-link">Home</Link>
            <span className="detail-nav-divider"> &gt; </span>
            <span className="detail-nav-link">Articles posted by {author.name}</span>
          </nav>

          <div className="ne-cat-grid" style={{ marginTop: 12 }}>
            {posts.length === 0 && <p style={{ padding: '2rem 0' }}>No published articles by {author.name} yet.</p>}
            {posts.map((post) => <PostCard key={post.id} post={post} showTag={showTag} showExcerpt={showExcerpt} />)}
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  // ── Cover Banner + Bio: full-width banner behind an overlapping avatar ────
  if (layout === 'Cover Banner + Bio') {
    return (
      <main>
        <Header activePath="/" />
        <div className="detail-container" style={pageStyle}>
          <div style={{ height: 160, background: 'linear-gradient(135deg,#1a1a2e,#2d1b1b)', borderRadius: 6, marginTop: 20 }}></div>
          <div className="detail-2-author-box" style={{ flexDirection: 'column', textAlign: 'center', marginTop: -46 }}>
            {author.image && (
              <div className="detail-2-author-avatar" style={{ margin: '0 auto' }}>
                <img
                  src={author.image}
                  alt={author.name}
                  className="detail-2-avatar-image"
                  style={{ border: '3px solid #fff' }}
                />
              </div>
            )}
            <BioBlock {...bioProps} />
          </div>

          <nav className="detail-nav" style={{ padding: '10px 0' }}>
            <Link title="Home" href="/" className="detail-nav-link">Home</Link>
            <span className="detail-nav-divider"> &gt; </span>
            <span className="detail-nav-link">Articles posted by {author.name}</span>
          </nav>

          <div className="ne-cat-grid" style={{ marginTop: 12 }}>
            {posts.length === 0 && <p style={{ padding: '2rem 0' }}>No published articles by {author.name} yet.</p>}
            {posts.map((post) => <PostCard key={post.id} post={post} showTag={showTag} showExcerpt={showExcerpt} />)}
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  // ── Centered Bio + Grid: default, matches your original design ───────────
  return (
    <main>
      <Header activePath="/" />

      <div className="cat-two-container" style={pageStyle}>
        <div className="cat-col">
          <header className="detail-header"></header>

          <div className="detail-container">
            <div className="detail-2-container">
              <div className="detail-2-author-section">
                <div className="detail-2-author-box">
                  {author.image && (
                    <div className="detail-2-author-avatar">
                      <img
                        src={author.image}
                        alt={author.name}
                        className="detail-2-avatar-image"
                        width="10"
                        height="10"
                      />
                    </div>
                  )}
                  <BioBlock {...bioProps} />
                </div>
              </div>

              <nav className="detail-nav" style={{ padding: '10px 0' }}>
                <Link title="Home" href="/" className="detail-nav-link">Home</Link>
                <span className="detail-nav-divider"> &gt; </span>
                <span className="detail-nav-link">Articles posted by {author.name}</span>
              </nav>

              <div className="ne-cat-grid" style={{ marginTop: 20 }}>
                {posts.length === 0 && (
                  <p style={{ padding: '2rem 0' }}>No published articles by {author.name} yet.</p>
                )}
                {posts.map((post) => <PostCard key={post.id} post={post} showTag={showTag} showExcerpt={showExcerpt} />)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
