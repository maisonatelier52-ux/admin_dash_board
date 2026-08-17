'use client';

import { useState } from 'react';
import Link from 'next/link';

const NAV_LINKS = [
  { href: '/', label: 'HOME' },
  { href: '/world', label: 'WORLD' },
  { href: '/us', label: 'US' },
  { href: '/business', label: 'BUSINESS' },
  { href: '/finance', label: 'FINANCE' },
  { href: '/entertainment', label: 'ENTERTAINMENT' },
  { href: '/technology', label: 'TECHNOLOGY' },
  { href: '/politics', label: 'POLITICS' },
  { href: '/sports', label: 'SPORTS' },
];

export default function MobileMenu({ open, onClose }) {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className={`mobile-menu-overlay${open ? ' active' : ''}`}>
      <div className="mobile-menu-header">
        <span>MENU</span>
        <button className="mobile-menu-close" onClick={onClose}>&#10005;</button>
      </div>
      <ul className="mobile-menu-list">
        {NAV_LINKS.map((link, i) => (
          <li
            className={`mobile-menu-item${activeIndex === i ? ' active' : ''}`}
            key={link.href}
          >
            <Link
              title="The Capitalism Blog | Global Business & Finance News Today"
              href={link.href}
              className={`mobile-menu-link${activeIndex === i ? ' active' : ''}`}
              onClick={() => {
                setActiveIndex(i);
                onClose();
              }}
            >
              {link.label}
            </Link>
            <span className="dropdown-arrow">&#9660;</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
