'use client';

import { useState } from 'react';
import Link from 'next/link';
import Ticker from './Ticker';
import Sidebar from './Sidebar';
import MobileMenu from './MobileMenu';

const DEFAULT_MENU = ['Home', 'World', 'U.S', 'Business', 'Finance', 'Entertainment', 'Technology', 'Politics', 'Sports'];

const DEFAULT_TOP_STORIES = [
  { category: 'Business', href: '/politics/jill-biden-memoir-joe-poor-debate-acknowledgment', title: 'In new memoir, Jill Biden wonders whether acknowledging Joe\u2019s poor debate would have been better' },
  { category: 'Politics', href: '/politics/pentagon-chief-review-out-of-step-with-nato-allies-doing', title: 'Pentagon Chief\u2019s Review Out of Step With NATO Allies\u2019 Actions' },
  { category: 'Business', href: '/business/grim-job-outlook-admin-assistants-use-ai-workforce-trends', title: 'A grim job outlook meets a scrappy workforce as administrative assistants harness AI' },
  { category: 'Business', href: '/business/apple-sues-openai-over-alleged-trade-secrets-theft', title: 'Apple files lawsuit accusing ChatGPT maker OpenAI of stealing trade secrets' },
];

function menuHref(label) {
  const clean = label.trim();
  if (clean.toLowerCase() === 'home') return '/';
  return '/' + clean.toLowerCase().replace(/\./g, '').replace(/\s+/g, '-');
}

function LogoImg({ className, branding }) {
  const isTextLogo = branding && branding.logoType === 'Text Logo';
  if (isTextLogo) {
    const style = {
      fontFamily: branding.font,
      fontSize: branding.size || 32,
      fontWeight: branding.weight === 'Bold' ? 700 : branding.weight === 'Semi-bold' ? 600 : 400,
      color: branding.color || '#111',
      letterSpacing: (branding.letterSpacing || 0) + 'px',
      textDecoration: 'none',
      display: 'inline-block',
    };
    return (
      <Link title="Home" href="/" className={className} style={style}>
        {branding.siteTitle || 'The Capitalism Blog'}
      </Link>
    );
  }
  return (
    <Link title="Home" href="/" className={className}>
      <img src="/site-assets/images/The-Capitalism-Blog-logo.svg" alt="Logo" className="header-logo-img" />
    </Link>
  );
}

function SocialLinks() {
  return (
    <div className="header-social-links">
      <a title="Medium" href="https://medium.com/@thecapitalismblog_" className="header-social-icon">
        <img src="/site-assets/images/medium.webp" alt="medium" />
      </a>
      <a title="Reddit" href="https://www.reddit.com/user/thecapitalismblognew/" className="header-social-icon reddit">
        <img src="/site-assets/images/reddit.png" alt="reddit" />
      </a>
      <a title="Substack" href="https://substack.com/@thecapitalismblog" className="header-social-icon">
        <img src="/site-assets/images/substack.webp" alt="substack" />
      </a>
      <a title="Twitter" href="https://x.com/thecapital_blog" className="header-social-icon">
        <img src="/site-assets/images/twitter.webp" alt="twitter" />
      </a>
    </div>
  );
}

function RightSideActions({ rightside }) {
  if (!rightside) return null;
  return (
    <div className="hdr-right-actions">
      {rightside.search && <button className="hdr-action-btn" aria-label="Search"><i className="fa-solid fa-magnifying-glass"></i></button>}
      {rightside.login && <Link href="/login" className="hdr-action-btn" title="Log in"><i className="fa-solid fa-user"></i></Link>}
      {rightside.subscribe && <a href="#subscribe" className="hdr-subscribe-btn">Subscribe</a>}
    </div>
  );
}

export default function HeaderClient({ activePath = '/', tickerItems, topStories = DEFAULT_TOP_STORIES, config = {} }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const layout = config.layout || 'Editorial Masthead';
  const menu = (config.menu && config.menu.length ? config.menu : DEFAULT_MENU).map(function (label) {
    return { href: menuHref(label), label: label.toUpperCase() };
  });
  const topbar = config.topbar || {};
  const rightside = config.rightside || { search: true, login: true, subscribe: true };
  const breaking = config.breaking || {};
  const fontFamily = config.font && config.font.family;
  const branding = config.branding || { logoType: 'Image Logo' };
  const masthead = config.masthead || {};

  const NavMenu = (
    <ul className="header-menu">
      {menu.map(function (link) {
        return (
          <li className="header-menu-item" key={link.href}>
            <Link href={link.href} className={'header-menu-link' + (activePath === link.href ? ' header-active' : '')}>
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  const wrapperStyle = fontFamily ? { fontFamily: fontFamily } : {};

  return (
    <div className={'hdr-layout-' + layout.toLowerCase().replace(/[^a-z0-9]+/g, '-')} style={wrapperStyle}>
      {breaking.enabled && breaking.text && (
        <div className="hdr-breaking-bar">
          <span className="hdr-breaking-label">BREAKING</span>
          <span className="hdr-breaking-text">{breaking.text}</span>
        </div>
      )}

      {topbar.enabled !== false && (
        <div
          className="hdr-topbar"
          style={{ background: topbar.bg || '#121212', color: topbar.text || '#fff', justifyContent: topbar.align === 'left' ? 'flex-start' : topbar.align === 'right' ? 'flex-end' : 'center' }}
        >
          {topbar.content}
        </div>
      )}

      <Ticker items={tickerItems} />

      <Sidebar open={sidebarOpen} onClose={function () { setSidebarOpen(false); }} />
      <MobileMenu open={mobileMenuOpen} onClose={function () { setMobileMenuOpen(false); }} />

      {layout === 'Minimal' ? (
        <div className="header-top-bar">
          <div className="header-top-container hdr-minimal-row">
            <LogoImg className="header-logo-container" branding={branding} />
            <nav className="hdr-inline-nav">{NavMenu}</nav>
            <RightSideActions rightside={rightside} />
          </div>
        </div>
      ) : layout === 'Split Layout' ? (
        <div className="header-top-bar">
          <div className="header-top-container hdr-split-row">
            <nav className="hdr-inline-nav">{NavMenu}</nav>
            <LogoImg className="header-logo-container" branding={branding} />
            <RightSideActions rightside={rightside} />
          </div>
        </div>
      ) : layout === 'Centered Logo' ? (
        <>
          <div className="header-top-bar">
            <div className="header-top-container hdr-centered-row">
              <button className="header-icon-btn" onClick={function () { setSidebarOpen(true); }}>&#9776;</button>
              <LogoImg className="header-logo-container hdr-centered-logo" branding={branding} />
              <RightSideActions rightside={rightside} />
            </div>
          </div>
          <nav className="header-navigation">
            <div className="header-nav-container hdr-nav-centered">
              {NavMenu}
              <button className="mobile-menu-toggle" onClick={function () { setMobileMenuOpen(true); }}>
                <span>MENU</span><span className="menu-icon">&#9776;</span>
              </button>
            </div>
          </nav>
        </>
      ) : layout === 'Magazine Red Bar' ? (
        <>
          <div className="header-top-bar">
            <div className="header-top-container">
              <button className="header-icon-btn" onClick={function () { setSidebarOpen(true); }}>&#9776;</button>
              <LogoImg className="header-logo-container" branding={branding} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <SocialLinks />
                <RightSideActions rightside={rightside} />
              </div>
            </div>
          </div>
          <nav className="header-navigation hdr-red-nav">
            <div className="header-nav-container">
              {NavMenu}
              <button className="mobile-menu-toggle" onClick={function () { setMobileMenuOpen(true); }}>
                <span>MENU</span><span className="menu-icon">&#9776;</span>
              </button>
            </div>
          </nav>
        </>
      ) : layout === 'Editorial Masthead' ? (
        <>
          <div className="hdr-masthead-strip"></div>
          {(masthead.quote || masthead.established) && (
            <div className="hdr-masthead-row">
              {masthead.quote && <span className="hdr-masthead-quote">&ldquo;{masthead.quote}&rdquo;</span>}
              {masthead.established && <span className="hdr-masthead-established">{masthead.established}</span>}
            </div>
          )}
          <div className="header-top-bar">
            <div className="header-top-container hdr-centered-row">
              <button className="header-icon-btn" onClick={function () { setSidebarOpen(true); }}>&#9776;</button>
              <LogoImg className="header-logo-container hdr-centered-logo" branding={branding} />
              <RightSideActions rightside={rightside} />
            </div>
          </div>
          {masthead.tagline && <div className="hdr-masthead-tagline">{masthead.tagline}</div>}
          <nav className="header-navigation">
            <div className="header-nav-container hdr-nav-centered">
              {NavMenu}
              <button className="mobile-menu-toggle" onClick={function () { setMobileMenuOpen(true); }}>
                <span>MENU</span><span className="menu-icon">&#9776;</span>
              </button>
            </div>
          </nav>
        </>
      ) : (
        // Magazine (Classic) - default/fallback
        <>
          <div className="header-top-bar">
            <div className="header-top-container">
              <div className="header-controls-left">
                <button className="header-icon-btn" onClick={function () { setSidebarOpen(true); }}>&#9776;</button>
              </div>
              <LogoImg className="header-logo-container" branding={branding} />
              <SocialLinks />
            </div>
          </div>
          <nav className="header-navigation">
            <div className="header-nav-container">
              {NavMenu}
              <button className="mobile-menu-toggle" onClick={function () { setMobileMenuOpen(true); }}>
                <span>MENU</span><span className="menu-icon">&#9776;</span>
              </button>
            </div>
          </nav>
        </>
      )}

      {topStories && topStories.length > 0 && (
        <div className="header-content-section">
          <div className="header-grid">
            {topStories.map(function (story) {
              return (
                <article className="header-article-card" key={story.href}>
                  <div className="header-category-tag">{story.category}</div>
                  <h2 className="header-article-title">
                    <Link title={story.title} href={story.href}>{story.title}</Link>
                  </h2>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
