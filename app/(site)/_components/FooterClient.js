import Link from 'next/link';
import NewsletterForm from './NewsletterForm';

const DEFAULT_TAGS = [
  { href: '/', label: 'Home' },
  { href: '/world', label: 'World' },
  { href: '/us', label: 'U.S' },
  { href: '/business', label: 'Business' },
  { href: '/entertainment', label: 'Entertainment' },
  { href: '/finance', label: 'Finance' },
  { href: '/politics', label: 'Politics' },
  { href: '/sports', label: 'Sport' },
  { href: '/technology', label: 'TechNews' },
];

const SOCIAL_URL_MAP = {
  facebook: 'https://facebook.com',
  twitter: 'https://twitter.com',
  instagram: 'https://instagram.com',
  medium: 'https://medium.com',
  reddit: 'https://reddit.com',
  substack: 'https://substack.com',
};

function socialLabel(platform) {
  return platform.charAt(0).toUpperCase() + platform.slice(1);
}

export default function FooterClient({ config = {} }) {
  const layout = config.layout || 'Classic';
  const columns = config.columns && config.columns.length ? config.columns : null;
  const style = config.style || {};
  const social = config.social || {};
  const bottomBar = config.bottomBar || { showMenu: false, links: [] };
  const newsletter = config.newsletter || { enabled: false };
  const branding = config.branding || {};
  const copyrightText = style.copyrightText || '\u00a9 Copyright 2026 - All Rights Reserved';
  const siteTitle = branding.siteTitle || style.siteTitle || 'The Capitalism Blog';
  const textColor = style.textColor;
  const headingColor = style.headingColor;

  const wrapperStyle = {};
  if (textColor) wrapperStyle.color = textColor;

  const brandStyle = {
    fontFamily: branding.font,
    fontWeight: 800,
  };
  if (branding.color) brandStyle.color = branding.color;
  if (branding.size) brandStyle.fontSize = branding.size;

  function NewsletterBlock() {
    if (!newsletter.enabled) return null;
    return (
      <div className="ftr-newsletter">
        <span className="ftr-newsletter-title">{newsletter.title || 'Subscribe to our newsletter'}</span>
        <NewsletterForm
          source="footer"
          formClassName="ftr-newsletter-form"
          inputClassName=""
          buttonClassName=""
          placeholder={newsletter.placeholder || 'Enter your email address'}
          buttonText={newsletter.buttonText || 'Subscribe'}
        />
      </div>
    );
  }

  function BottomBarLinks() {
    if (!bottomBar.showMenu || !bottomBar.links || !bottomBar.links.length) return null;
    return (
      <nav className="ftr-bottombar-links">
        {bottomBar.links.map(function (l, i) {
          return <Link key={i} href={l.url || '/'} title={l.label}>{l.label}</Link>;
        })}
      </nav>
    );
  }

  // ── Classic (default): matches the original site design exactly ────────
  if (layout === 'Classic') {
    return (
      <footer className="footer-main" style={wrapperStyle}>
        <div className="footer-container">
          <div className="footer-top">
            <div className="footer-column">
              <h2 className="footer-section-title" style={headingColor ? { color: headingColor } : {}}>About Us</h2>
              <p className="footer-about-text">
                The Capitalism Blog is a global news platform covering World, U.S., Business, Finance, Entertainment, Technology, Politics, and Sports
              </p>
              <p className="footer-about-text">
                We deliver timely, accurate, and insightful reporting to keep you informed in a fast-changing global economy.
              </p>
            </div>

            <div className="footer-column">
              <h2 className="footer-section-title" style={headingColor ? { color: headingColor } : {}}>Tag Cloud</h2>
              <div className="footer-tags">
                {DEFAULT_TAGS.map(function (tag) {
                  return (
                    <Link key={tag.href + tag.label} title={tag.label} href={tag.href} className="footer-tag">
                      {tag.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="footer-column">
              <h2 className="footer-section-title" style={headingColor ? { color: headingColor } : {}}>Hot News</h2>
              <div className="footer-news-item">
                <div className="footer-news-author">
                  <Link title="William A. Kim" href="/author/william-a-kim">
                    Written by:<br /> William <br /> A.Kim
                  </Link>
                </div>
                <div className="footer-news-title">William covers us politics and sports news across the world</div>
              </div>
              <div className="footer-news-item">
                <div className="footer-news-author">
                  <Link title="Harrison B. Brown" href="/author/harrison-b-brown">
                    Written by:<br />Harrison <br /> B. Brown
                  </Link>
                </div>
                <div className="footer-news-title">focuses on Entertainment trends, analyzing how business, technology and Finance developments</div>
              </div>
            </div>

            <div className="footer-column">
              <h2 className="footer-section-title" style={headingColor ? { color: headingColor } : {}}>Social Media</h2>
              <ul className="footer-meta-list">
                {['medium', 'reddit', 'twitter', 'substack'].map(function (p) {
                  return (
                    <li className="footer-meta-item" key={p}>
                      <a title={socialLabel(p)} href={SOCIAL_URL_MAP[p]} className="footer-meta-link">{socialLabel(p)}</a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <NewsletterBlock />

          <div className="footer-bottom">
            {bottomBar.showMenu && bottomBar.links && bottomBar.links.length > 0 ? (
              <nav className="footer-nav">
                {bottomBar.links.map(function (l, i) {
                  return <Link key={i} title={l.label} href={l.url || '/'} className="footer-nav-link">{l.label}</Link>;
                })}
              </nav>
            ) : (
              <div className="footer-nav">
                <Link title="Home" href="/" className="footer-nav-link">Home</Link>
                <Link title="Privacy and Policy" href="/privacy-policy" className="footer-nav-link">Privacy and Policy</Link>
                <Link title="Top News" href="/" className="footer-nav-link">Top News</Link>
              </div>
            )}
            <div className="footer-copyright">
              <span className="footer-copyright-text">{copyrightText}</span>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // ── Minimal: single dark row, condensed links ────────────────────────────
  if (layout === 'Minimal') {
    return (
      <footer className="ftr-minimal" style={wrapperStyle}>
        <NewsletterBlock />
        <div className="ftr-minimal-inner">
          <span className="ftr-minimal-brand" style={brandStyle}>{siteTitle}</span>
          <nav className="ftr-minimal-links">
            {bottomBar.showMenu && bottomBar.links && bottomBar.links.length > 0 ? (
              bottomBar.links.map(function (l, i) {
                return <Link key={i} href={l.url || '/'}>{l.label}</Link>;
              })
            ) : (
              <>
                <Link href="/">Home</Link>
                <Link href="/privacy-policy">Privacy</Link>
              </>
            )}
            {social.show && (social.links || []).map(function (s, i) {
              return <a key={i} href={s.url} target="_blank" rel="noreferrer">{socialLabel(s.platform)}</a>;
            })}
          </nav>
          <span className="ftr-minimal-copy">{copyrightText}</span>
        </div>
      </footer>
    );
  }

  // ── Columns: N equal columns from saved column data, centered bottom row ─
  if (layout === 'Columns') {
    const cols = columns || [
      { title: 'About', links: ['The Capitalism Blog is a global news platform.'] },
      { title: 'Quick Links', links: ['Home', 'World', 'Business'] },
      { title: 'Contact', links: ['email@example.com'] },
    ];
    return (
      <footer className="ftr-columns" style={wrapperStyle}>
        <div className="ftr-columns-brand">
          <span style={brandStyle}>{siteTitle}</span>
          {branding.tagline && <p className="ftr-columns-tagline">{branding.tagline}</p>}
        </div>

        <div className="ftr-columns-grid">
          {cols.map(function (col, i) {
            return (
              <div className="ftr-columns-col" key={i}>
                <h3 style={headingColor ? { color: headingColor } : {}}>{col.title}</h3>
                <ul>
                  {(col.links || []).map(function (link, li) {
                    return <li key={li}>{link}</li>;
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <NewsletterBlock />

        {style.divider !== false && <div className="ftr-columns-divider"></div>}
        <div className="ftr-columns-bottom">
          {social.show && (social.links || []).map(function (s, i) {
            return <a key={i} href={s.url} target="_blank" rel="noreferrer">{socialLabel(s.platform)}</a>;
          })}
        </div>
        {bottomBar.showMenu && bottomBar.links && bottomBar.links.length > 0 && (
          <div className="ftr-columns-bottom">
            {bottomBar.links.map(function (l, i) {
              return <Link key={i} href={l.url || '/'}>{l.label}</Link>;
            })}
          </div>
        )}
        {style.showCopyright !== false && <div className="ftr-columns-copy">{copyrightText}</div>}
      </footer>
    );
  }

  // ── Compact: single row, brand + one link, minimal footprint ────────────
  if (layout === 'Compact') {
    return (
      <footer className="ftr-compact" style={wrapperStyle}>
        <div className="ftr-compact-inner">
          <span style={brandStyle}>{siteTitle}</span>
          <span>{copyrightText}</span>
          <div className="ftr-compact-links">
            {bottomBar.showMenu && bottomBar.links && bottomBar.links.length > 0 && bottomBar.links.map(function (l, i) {
              return <Link key={i} href={l.url || '/'}>{l.label}</Link>;
            })}
            {social.show && (social.links || [])[0] && (
              <a href={social.links[0].url} target="_blank" rel="noreferrer">{socialLabel(social.links[0].platform)}</a>
            )}
          </div>
        </div>
      </footer>
    );
  }

  // ── Dark: dark theme, centered link row ──────────────────────────────────
  if (layout === 'Dark') {
    return (
      <footer className="ftr-dark" style={wrapperStyle}>
        <NewsletterBlock />
        <div className="ftr-dark-inner">
          <span className="ftr-dark-brand" style={brandStyle}>{siteTitle}</span>
          {branding.tagline && <p className="ftr-dark-tagline">{branding.tagline}</p>}
          <nav className="ftr-dark-links">
            {bottomBar.showMenu && bottomBar.links && bottomBar.links.length > 0 ? (
              bottomBar.links.map(function (l, i) {
                return <Link key={i} href={l.url || '/'}>{l.label}</Link>;
              })
            ) : (
              <>
                <Link href="/">Home</Link>
                <Link href="/privacy-policy">Privacy</Link>
              </>
            )}
            {social.show && (social.links || []).map(function (s, i) {
              return <a key={i} href={s.url} target="_blank" rel="noreferrer">{socialLabel(s.platform)}</a>;
            })}
          </nav>
          {style.showCopyright !== false && <span className="ftr-dark-copy">{copyrightText}</span>}
        </div>
      </footer>
    );
  }

  // ── Light: same as Dark structurally but light background ───────────────
  return (
    <footer className="ftr-light" style={wrapperStyle}>
      <NewsletterBlock />
      <div className="ftr-light-inner">
        <span className="ftr-light-brand" style={brandStyle}>{siteTitle}</span>
        {branding.tagline && <p className="ftr-light-tagline">{branding.tagline}</p>}
        <nav className="ftr-light-links">
          {bottomBar.showMenu && bottomBar.links && bottomBar.links.length > 0 ? (
            bottomBar.links.map(function (l, i) {
              return <Link key={i} href={l.url || '/'}>{l.label}</Link>;
            })
          ) : (
            <>
              <Link href="/">Home</Link>
              <Link href="/privacy-policy">Privacy</Link>
            </>
          )}
          {social.show && (social.links || []).map(function (s, i) {
            return <a key={i} href={s.url} target="_blank" rel="noreferrer">{socialLabel(s.platform)}</a>;
          })}
        </nav>
        {style.showCopyright !== false && <span className="ftr-light-copy">{copyrightText}</span>}
      </div>
    </footer>
  );
}
