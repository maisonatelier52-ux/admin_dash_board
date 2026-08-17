import Link from 'next/link';

export default function Section3({ featured, sidebarItems = [], rightItems = [] }) {
  if (!featured) return null;

  return (
    <div className="section-three-container">
      <div className="section-three-header">
        <div className="section-three-header-content">
          <h2 className="section-three-header-title">WORLD REPORT</h2>
          <p className="section-three-header-subtitle">Global news, analysis, and in-depth reporting</p>
        </div>
      </div>

      <div className="section-three-main">
        <div className="section-three-left">
          {sidebarItems.map((item, i) => (
            <div className="section-three-sidebar-card" key={i}>
              <div className="section-three-sidebar-header">
                <span className="section-three-sidebar-header-red">GLOBAL</span>
                <span className="section-three-sidebar-header-gray">NEWS</span>
              </div>
              <div className="section-three-sidebar-category">{item.category}</div>
              <h2 className="section-three-sidebar-title">
                <Link title={item.title} href={item.href}>{item.title}</Link>
              </h2>
              <p className="section-three-sidebar-description">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="section-three-center">
          {featured.image && (
            <div className="section-three-featured-image">
              <div className="section-three-image-label">{featured.category}</div>
              <img src={featured.image} alt={featured.title} />
            </div>
          )}

          <h2 className="section-three-article-title">
            <Link title={featured.title} href={featured.href}>{featured.title}</Link>
          </h2>
          <p className="section-1-subtitle">{featured.description}</p>

          {featured.author && (
            <div className="section-three-article-meta">
              By <span className="section-three-article-meta-name">{featured.author}</span>
              {featured.date && ` / ${featured.date}`}
            </div>
          )}

          <div className="section-three-article-content">
            <div className="section-three-content-column">
              <p className="section-three-content-first-letter">{featured.excerptLeft}</p>
            </div>
            <div className="section-three-content-column">
              <p>{featured.excerptRight}</p>
              <Link title={featured.title} href={featured.href} className="section-three-read-more">
                Read the Post →
              </Link>
            </div>
          </div>
        </div>

        <div className="section-three-right">
          <div className="section-three-form-wrapper">
            <form>
              <div className="section-three-form-group">
                <label className="section-three-form-label">Your name</label>
                <input type="text" className="section-three-form-input" />
              </div>
              <div className="section-three-form-group">
                <label className="section-three-form-label">Your email</label>
                <input type="email" className="section-three-form-input" />
              </div>
              <div className="section-three-form-group">
                <label className="section-three-form-label">Subject</label>
                <input type="text" className="section-three-form-input" />
              </div>
              <div className="section-three-form-group">
                <label className="section-three-form-label">Your message (optional)</label>
                <div className="section-three-form-textarea-wrapper">
                  <textarea className="section-three-form-textarea"></textarea>
                  <span className="section-three-form-icon">✎</span>
                </div>
              </div>
              <button type="submit" className="section-three-form-button">Submit</button>
            </form>
          </div>

          <div className="section-three-right-cards">
            {rightItems.map((item, i) => (
              <div className="section-three-right-card" key={i}>
                <div className="section-three-right-card-header">
                  <span className="section-three-right-card-header-red">GLOBAL</span>
                  <span className="section-three-right-card-header-gray">NEWS</span>
                </div>
                <div className="section-three-right-card-category">{item.category}</div>
                <h2 className="section-three-right-card-title">
                  <Link title={item.title} href={item.href}>{item.title}</Link>
                </h2>
                <p className="section-three-right-card-description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
