import Link from 'next/link';

export default function Section2({ items = [] }) {
  if (!items.length) return null;

  return (
    <div className="section-2-container">
      {items.map((item, i) => (
        <div className="section-2-card" key={i}>
          <div className="section-2-category">{item.category}</div>
          <h2 className="section-2-title">
            <Link title={item.title} href={item.href}>{item.title}</Link>
          </h2>
          <p className="section-2-description">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
