import Header from './_components/Header';
import Footer from './_components/Footer';
import Section1 from './_components/Section1';
import Section2 from './_components/Section2';
import Section3 from './_components/Section3';
import NewspaperEditorial from './_components/NewspaperEditorial';
import ModernMagazine from './_components/ModernMagazine';
import DarkNews from './_components/DarkNews';
import MasonryEditorial from './_components/MasonryEditorial';
import { publicApi } from '../../apis/publicApi';

const FALLBACK_SECTION1_ITEMS = [
  {
    category: 'Business',
    href: '/business/small-businesses-benefit-from-close-to-home-summer-travel',
    title: 'Small businesses say they\u2019re having a good summer as Americans travel closer to home',
    description: 'Made in Kansas City owner Keith Bradley has seen an influx of customers for his business as soccer fans have flocked to the city which is hosting FIFA World Cup soccer games Monday, June 29, 2026, in Kansas City, Kan.',
    sub: {
      category: 'Business',
      href: '/business/small-businesses-benefit-from-close-to-home-summer-travel',
      title: 'Small businesses say they\u2019re having a good summer as Americans travel closer to home',
      description: 'Made in Kansas City owner Keith Bradley has seen an influx of customers for his business as soccer fans have flocked to the city which is hosting FIFA World Cup soccer games Monday, June 29, 2026, in Kansas City, Kan.',
    },
  },
  {
    category: 'US',
    href: '/us/investigators-searching-arizona-disappearance-nancy-guthrie',
    title: 'Investigators searching a location in Arizona in disappearance of Nancy Guthrie',
    description: 'FBI agents were going door to door in Annie Guthrie\u2019s neighborhood Tuesday afternoon, briefly speaking to residents as the search for Nancy Guthrie continues.',
    sub: {
      category: 'Business',
      href: '/business/surging-chinese-exports-threaten-europe-raise-g7-concerns',
      title: 'China Shock 2.0: Surging Chinese exports threaten Europe\u2019s economy, raising concern at G7 summit',
      description: 'French President Emmanuel Macron walks with European Commission President Ursula von der Leyen during the G7 summit in Evian-les-Bains, France, Monday, June 15, 2026.',
    },
  },
  {
    category: 'Entertainment',
    href: '/entertainment/logan-pauls-pikachu-illustrator-pokemon-card-sells-record',
    title: 'Logan Paul\u2019s Pikachu Illustrator Pok\u00e9mon card sells for record $16.5M at auction',
    description: 'Logan Paul poses for a photo at the Tempo by Hilton Times Square on March 26, 2025, in New York.',
    sub: {
      category: 'Politics',
      href: '/politics/trump-golf-course-renovation-plans-major-washington-tournament',
      title: 'Trump Golf Course Renovation Plans Could Bring Major Tournament to Washington',
      description: 'President Donald Trump, from right, and Interior Secretary Doug Burgum tour the East Potomac Park golf course, Sunday, June 28, 2026, in Washington.',
    },
  },
];

// Turn real Article documents into the { category, href, title, description, sub } shape Section1 expects.
function articlesToSection1Items(articles) {
  const items = [];
  for (let i = 0; i + 1 < articles.length && items.length < 3; i += 2) {
    const main = articles[i];
    const sub = articles[i + 1];
    items.push({
      category: main.category || 'News',
      href: `/${(main.category || 'news').toLowerCase()}/${main.slug}`,
      title: main.title,
      description: main.excerpt,
      image: main.image,
      sub: {
        category: sub.category || 'News',
        href: `/${(sub.category || 'news').toLowerCase()}/${sub.slug}`,
        title: sub.title,
        description: sub.excerpt,
        image: sub.image,
      },
    });
  }
  return items;
}

function articleToLinkItem(a) {
  return {
    category: a.category || 'News',
    href: `/${(a.category || 'news').toLowerCase()}/${a.slug}`,
    title: a.title,
    description: a.excerpt,
    image: a.image,
  };
}

function articleToFeatured(a) {
  const excerpt = a.excerpt || '';
  const mid = Math.ceil(excerpt.length / 2);
  return {
    category: a.category || 'News',
    href: `/${(a.category || 'news').toLowerCase()}/${a.slug}`,
    title: a.title,
    description: excerpt,
    image: a.image,
    author: a.author,
    date: a.date,
    excerptLeft: excerpt.slice(0, mid),
    excerptRight: excerpt.slice(mid),
  };
}

export default async function HomePage() {
  const [articles, homepageConfig] = await Promise.all([
    publicApi.getArticles({ limit: 20 }),
    publicApi.getHomepage(),
  ]);

  const blocks = (homepageConfig && homepageConfig.blocks) || [];
  const templateBlock = blocks[0];

  // New template system: if a block is saved and it's the built-out
  // Newspaper Editorial template, render it. Everything else (no saved
  // block yet, or a template that isn't built out) falls back to the
  // original simple sections so the homepage never looks empty.
  if (templateBlock && templateBlock.type === 'newspaperEditorial') {
    return (
      <main>
        <Header activePath="/" />
        <NewspaperEditorial data={templateBlock.data || {}} />
        <Footer />
      </main>
    );
  }

  if (templateBlock && templateBlock.type === 'modernMagazine') {
    return (
      <main>
        <Header activePath="/" />
        <ModernMagazine data={templateBlock.data || {}} />
        <Footer />
      </main>
    );
  }

  if (templateBlock && templateBlock.type === 'darkNews') {
    return (
      <main>
        <Header activePath="/" />
        <DarkNews data={templateBlock.data || {}} />
        <Footer />
      </main>
    );
  }

  if (templateBlock && templateBlock.type === 'masonryEditorial') {
    return (
      <main>
        <Header activePath="/" />
        <MasonryEditorial data={templateBlock.data || {}} />
        <Footer />
      </main>
    );
  }

  const hasArticles = articles && articles.length > 0;
  const heroStyle = (homepageConfig && homepageConfig.hpSettings && homepageConfig.hpSettings.heroStyle) || 'default';

  const section1Items = articles && articles.length >= 2
    ? articlesToSection1Items(articles)
    : FALLBACK_SECTION1_ITEMS;

  // Show Section 2/3 as soon as there's at least one real article - reuse
  // articles if there aren't enough distinct ones yet, rather than hiding
  // the section entirely until 8+ articles exist.
  function pick(list, start, count) {
    if (!list.length) return [];
    const out = [];
    for (let i = 0; i < count; i += 1) {
      out.push(list[(start + i) % list.length]);
    }
    return out;
  }

  const section2Items = hasArticles ? pick(articles, 3, 3).map(articleToLinkItem) : null;
  const section3Featured = hasArticles ? articleToFeatured(pick(articles, 6, 1)[0]) : null;
  const section3Sidebar = hasArticles ? pick(articles, 7, 2).map(articleToLinkItem) : [];
  const section3Right = hasArticles ? pick(articles, 9, 2).map(articleToLinkItem) : [];

  return (
    <main>
      <Header activePath="/" />
      <Section1 items={section1Items} heroStyle={heroStyle} />
      {section2Items && <Section2 items={section2Items} />}
      {section3Featured && (
        <Section3 featured={section3Featured} sidebarItems={section3Sidebar} rightItems={section3Right} />
      )}
      {/* Sections 4\u20138 coming next */}
      <Footer />
    </main>
  );
}
