'use client';

import Link from 'next/link';

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div
        className={`sidebar-overlay${open ? ' active' : ''}`}
        onClick={onClose}
      />
      <div className={`sidebar-container${open ? ' active' : ''}`} id="sidebar">
        <div className="sidebar-header">
          <img src="/site-assets/images/The-Capitalism-Blog-logo.svg" alt="Logo" />
          <button className="sidebar-close-btn" onClick={onClose}>&laquo;</button>
        </div>

        <div className="sidebar-content">
          <div className="sidebar-author-section">
            <h2 className="sidebar-author-title">AUTHOR</h2>
            <div className="sidebar-author-box">
              <div className="sidebar-author-avatar">
                <img
                  src="/site-assets/images/william-a-kim.jpg"
                  alt="William A. Kim"
                  className="sidebar-author-image"
                />
              </div>
              <div className="sidebar-author-info">
                <div className="sidebar-author-role">Editor</div>
                <h2 className="sidebar-author-name">
                  <Link title="The Capitalism Blog | Global Business & Finance News Today" href="/author/william-a-kim">
                    William A.Kim
                  </Link>
                </h2>
                <p className="sidebar-author-bio">William covers us politics and sports news across the world.</p>
              </div>
            </div>
          </div>

          <div className="sidebar-show-section">
            <h2 className="sidebar-show-title">TODAY SHOW</h2>
            <div className="sidebar-show-item">
              <img
                src="/site-assets/images/Tony-Clark.webp"
                alt="Show"
                className="sidebar-show-image"
              />
              <p className="sidebar-show-text">
                <Link
                  title="The Capitalism Blog | Global Business & Finance News Today"
                  href="/sports/tony-clark-resigns-mlb-players-union-head-cap-fight-looms"
                >
                  Tony Clark resigns as MLB players&rsquo; union head as possible cap fight looms
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
