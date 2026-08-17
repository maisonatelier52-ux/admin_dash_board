const COUNTRIES = [
  { flag: '🇺🇸', name: 'United States', pct: 34 },
  { flag: '🇲🇽', name: 'Mexico', pct: 22 },
  { flag: '🇧🇷', name: 'Brazil', pct: 14 },
  { flag: '🇦🇷', name: 'Argentina', pct: 10 },
  { flag: '🇨🇴', name: 'Colombia', pct: 8 },
  { flag: '🇨🇱', name: 'Chile', pct: 6 },
  { flag: '🇵🇪', name: 'Peru', pct: 4 },
  { flag: '🇪🇸', name: 'Spain', pct: 2 }
];

const DEVICES = [
  { name: 'Mobile', pct: 58, color: '#1a1f3c', icon: '📱' },
  { name: 'Desktop', pct: 34, color: '#22c55e', icon: '💻' },
  { name: 'Tablet', pct: 8, color: '#f59e0b', icon: '📲' }
];

const WEEKLY_VISITS = [420, 580, 360, 720, 640, 810, 490];
const WEEK_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function AudiencePage() {
  const maxVisit = Math.max(...WEEKLY_VISITS);

  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <h1>Audience</h1>
          <p>Visitor stats by country and device</p>
        </div>
      </div>

      <div className="audience-grid">
        <div className="scard">
          <div className="scard-head"><h2>Top Countries</h2></div>
          <div className="country-list">
            {COUNTRIES.map(function (c) {
              return (
                <div className="country-row" key={c.name}>
                  <span className="country-flag">{c.flag}</span>
                  <span className="country-name">{c.name}</span>
                  <div className="country-bar-wrap">
                    <div className="country-bar" style={{ width: (c.pct * 2) + '%' }}></div>
                  </div>
                  <span className="country-pct">{c.pct}%</span>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <div className="scard" style={{ marginBottom: 14 }}>
            <div className="scard-head"><h2>Devices</h2></div>
            <div className="device-list">
              {DEVICES.map(function (d) {
                return (
                  <div className="device-row" key={d.name}>
                    <div className="device-icon">{d.icon}</div>
                    <span className="device-name">{d.name}</span>
                    <div className="device-bar-wrap">
                      <div className="device-bar" style={{ width: d.pct + '%', background: d.color }}></div>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 700, minWidth: 32, textAlign: 'right' }}>
                      {d.pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="scard">
            <div className="scard-head"><h2>Weekly Visits</h2></div>
            <div className="mini-chart">
              {WEEKLY_VISITS.map(function (v, i) {
                return <div className="mini-bar" style={{ height: ((v / maxVisit) * 100) + '%' }} key={i}></div>;
              })}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 16px 12px', fontSize: '0.68rem', color: 'var(--muted)' }}>
              {WEEK_LABELS.map(function (label) {
                return <span key={label}>{label}</span>;
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}