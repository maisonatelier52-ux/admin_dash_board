import Link from 'next/link';

const DEFAULT_ITEMS = [
  { href: '/world/gazas-nasser-hospital-condemns-msf-suspension-most-sevice', text: "Gaza\u2019s Nasser Hospital condemns MSF decision to suspend most services" },
  { href: '/entertainment/logan-pauls-pikachu-illustrator-pokemon-card-sells-record', text: "Logan Paul\u2019s Pikachu Illustrator Pok\u00e9mon card sells for record $16.5M at auction" },
  { href: '/technology/one-tech-tip-take-iphone-security-to-extreme-lockdown-mode', text: 'One Tech Tip: Utilize Lockdown Mode to enhance the security of your iPhone.' },
  { href: '/business/kraft-heinz-pauses-plans-to-split-into-two-companies-fixable', text: "Kraft Heinz pauses plans to split into 2 companies, says its problems are \u2018fixable\u2019" },
];

export default function Ticker({ items = DEFAULT_ITEMS }) {
  const looped = [...items, ...items];
  return (
    <div className="header-ticker-wrapper">
      <div className="header-ticker-container">
        <div className="header-ticker-label">
          <span className="header-ticker-icon">&#9889;</span>
          <span>LATEST</span>
        </div>
        <div className="header-ticker-content">
          {looped.map((item, i) => (
            <span className="header-ticker-item" key={i}>
              <Link title="The Capitalism Blog | Global Business & Finance News Today" href={item.href}>
                {item.text}
              </Link>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
