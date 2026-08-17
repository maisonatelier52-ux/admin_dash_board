'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

function BigStoryHero({ items }) {
  const main = items[0];
  if (!main) return null;
  return (
    <div className="section-1-container section-1-bigstory">
      <div className="section-1-card" style={{ gridColumn: '1 / -1' }}>
        <div className="section-1-card-header">
          <span className="section-1-card-header-red">TOP</span>
          <span className="section-1-card-header-gray">STORY</span>
        </div>
        <div className="section-1-card-category">{main.category}</div>
        <h2 className="section-1-card-title" style={{ fontSize: '1.6rem' }}>
          <Link title={main.title} href={main.href}>{main.title}</Link>
        </h2>
        <p className="section-1-card-description">{main.description}</p>
      </div>
    </div>
  );
}

function CarouselHero({ items }) {
  const [idx, setIdx] = useState(0);
  const slides = items.length ? items : [];

  useEffect(function () {
    if (slides.length < 2) return;
    const t = setInterval(function () {
      setIdx(function (i) { return (i + 1) % slides.length; });
    }, 5000);
    return function () { clearInterval(t); };
  }, [slides.length]);

  const current = slides[idx];
  if (!current) return null;

  return (
    <div className="section-1-container section-1-carousel">
      <div className="section-1-card" style={{ gridColumn: '1 / -1' }}>
        <div className="section-1-card-header">
          <span className="section-1-card-header-red">TOP</span>
          <span className="section-1-card-header-gray">NEWS</span>
        </div>
        <div className="section-1-card-category">{current.category}</div>
        <h2 className="section-1-card-title">
          <Link title={current.title} href={current.href}>{current.title}</Link>
        </h2>
        <p className="section-1-card-description">{current.description}</p>
        <div className="hpp-dots" style={{ marginTop: 10 }}>
          {slides.map(function (_, i) {
            return (
              <span
                key={i}
                className={i === idx ? 'active' : ''}
                style={{ cursor: 'pointer', background: i === idx ? 'var(--section-accent, #1a1f3c)' : '#ccc' }}
                onClick={function () { setIdx(i); }}
              ></span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function GridHero({ items }) {
  const main = items[0];
  const side = items.slice(1, 5);
  if (!main) return null;
  return (
    <div className="section-1-container section-1-gridhero" style={{ display: 'flex', gap: 16 }}>
      <div className="section-1-card" style={{ flex: 2 }}>
        <div className="section-1-card-header">
          <span className="section-1-card-header-red">TOP</span>
          <span className="section-1-card-header-gray">NEWS</span>
        </div>
        <div className="section-1-card-category">{main.category}</div>
        <h2 className="section-1-card-title">
          <Link title={main.title} href={main.href}>{main.title}</Link>
        </h2>
        <p className="section-1-card-description">{main.description}</p>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {side.map(function (item, i) {
          return (
            <div className="section-1-card" key={i} style={{ padding: '10px 12px' }}>
              <div className="section-1-card-category">{item.category}</div>
              <h2 className="section-1-card-title" style={{ fontSize: '0.9rem' }}>
                <Link title={item.title} href={item.href}>{item.title}</Link>
              </h2>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function VideoHero({ items }) {
  const main = items[0];
  if (!main) return null;
  return (
    <div className="section-1-container section-1-videohero">
      <div className="section-1-card" style={{ gridColumn: '1 / -1', position: 'relative' }}>
        <div className="section-1-card-header">
          <span className="section-1-card-header-red">TOP</span>
          <span className="section-1-card-header-gray">VIDEO</span>
        </div>
        <div className="section-1-card-category">{main.category}</div>
        <h2 className="section-1-card-title">
          <Link title={main.title} href={main.href}>{main.title}</Link>
        </h2>
        <p className="section-1-card-description">{main.description}</p>
      </div>
    </div>
  );
}

function SplitHero({ items }) {
  const main = items[0];
  const list = items.slice(1, 4);
  if (!main) return null;
  return (
    <div className="section-1-container section-1-splithero" style={{ display: 'flex', gap: 16 }}>
      <div className="section-1-card" style={{ flex: 2 }}>
        <div className="section-1-card-header">
          <span className="section-1-card-header-red">TOP</span>
          <span className="section-1-card-header-gray">NEWS</span>
        </div>
        <div className="section-1-card-category">{main.category}</div>
        <h2 className="section-1-card-title">
          <Link title={main.title} href={main.href}>{main.title}</Link>
        </h2>
        <p className="section-1-card-description">{main.description}</p>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12 }}>
        {list.map(function (item, i) {
          return (
            <div key={i} style={{ borderBottom: '1px solid #e4e9f2', paddingBottom: 8 }}>
              <div className="section-1-card-category">{item.category}</div>
              <h2 className="section-1-card-title" style={{ fontSize: '0.9rem' }}>
                <Link title={item.title} href={item.href}>{item.title}</Link>
              </h2>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DefaultThreeCardHero({ items }) {
  return (
    <div className="section-1-container">
      {items.map((item, i) => (
        <div className="section-1-card" key={i}>
          <div className="section-1-card-header">
            <span className="section-1-card-header-red">TOP</span>
            <span className="section-1-card-header-gray">NEWS</span>
          </div>
          <div className="section-1-card-category">{item.category}</div>
          <h2 className="section-1-card-title">
            <Link title={item.title} href={item.href}>{item.title}</Link>
          </h2>
          <p className="section-1-card-description">{item.description}</p>

          {item.sub && (
            <>
              <div className="section-1-card-divider"></div>
              <div className="section-1-card-tags">{item.sub.category}</div>
              <h2 className="section-1-card-subtitle">
                <Link title={item.sub.title} href={item.sub.href}>{item.sub.title}</Link>
              </h2>
              <p className="section-1-card-description">{item.sub.description}</p>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

// Flattens the { category, href, title, description, sub } shape (used by the
// default 3-card layout) into a plain list of items for the single-hero layouts.
function flattenItems(items) {
  const out = [];
  items.forEach(function (item) {
    out.push(item);
    if (item.sub) out.push(item.sub);
  });
  return out;
}

export default function Section1({ items = [], heroStyle = 'default' }) {
  if (!items.length) return null;

  const flat = flattenItems(items);

  switch (heroStyle) {
    case 'big-story':
      return <BigStoryHero items={flat} />;
    case 'carousel':
      return <CarouselHero items={flat} />;
    case 'grid-hero':
      return <GridHero items={flat} />;
    case 'video-hero':
      return <VideoHero items={flat} />;
    case 'split-hero':
      return <SplitHero items={flat} />;
    default:
      return <DefaultThreeCardHero items={items} />;
  }
}
