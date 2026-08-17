'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext(null);

function loadData(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (raw !== null) return JSON.parse(raw);
  } catch (e) {}
  return fallback;
}

function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {}
}

const DEFAULTS = {
  articles: [
    { id: 67, title: "JD Vance Leads High-Stakes Iran Talks in Switzerland", category: "US", author: "Charles C. James", status: "Published", date: "2026-06-23" },
    { id: 66, title: "Climate Change Threatens Thousands of Plant Species", category: "Weather", author: "Bettye Hays", status: "Published", date: "2026-05-08" },
    { id: 65, title: "How Ted Turner Revolutionized 24-Hour TV News", category: "US", author: "Charles C. James", status: "Published", date: "2026-05-07" },
    { id: 64, title: "NY Faces $74M Loss Over Immigrant CDL Dispute", category: "Transportation", author: "Gale Hardy", status: "Published", date: "2026-05-26" },
    { id: 63, title: "DACA Delays Leave Dreamers Jobless, Facing Deportation", category: "Immigration", author: "Antonia Allison", status: "Published", date: "2026-05-01" },
    { id: 62, title: "Sandy Hook Tip System Logs 400K Safety Reports", category: "US", author: "Charles C. James", status: "Published", date: "2026-04-29" },
    { id: 61, title: "King Charles, Camilla Visit NYC for Key US Events", category: "US", author: "Charles C. James", status: "Published", date: "2026-04-29" },
    { id: 60, title: "Baton Rouge Mall Shooting Leaves 1 Dead, 5 Injured", category: "Politics", author: "Charles C. James", status: "Published", date: "2026-04-28" }
  ],
  categories: [
    { id: 1, name: "US", slug: "us", color: "#1d4ed8" },
    { id: 2, name: "Weather", slug: "weather", color: "#0891b2" },
    { id: 3, name: "Transportation", slug: "transportation", color: "#ea580c" },
    { id: 4, name: "Immigration", slug: "immigration", color: "#7e22ce" },
    { id: 5, name: "Politics", slug: "politics", color: "#ca8a04" },
    { id: 6, name: "Health", slug: "health", color: "#dc2626" }
  ],
  authors: [
    { id: 1, name: "Charles C. James", email: "charles@latamchronicle.co" },
    { id: 2, name: "Bettye Hays", email: "bettye@latamchronicle.co" },
    { id: 3, name: "Gale Hardy", email: "gale@latamchronicle.co" },
    { id: 4, name: "Antonia Allison", email: "antonia@latamchronicle.co" }
  ],
  mediaFiles: [
    { name: "Defying.webp", src: "/images/Defying.webp", size: 4200000 },
    { name: "frontman.webp", src: "/images/frontman.webp", size: 3800000 },
    { name: "jd-vance.webp", src: "/images/jd-vance.webp", size: 5100000 },
    { name: "Kevin-Hern.webp", src: "/images/Kevin-Hern.webp", size: 3600000 },
    { name: "Marguerite.webp", src: "/images/Marguerite.webp", size: 4400000 },
    { name: "Oil-gas.webp", src: "/images/Oil-gas.webp", size: 5800000 },
    { name: "strait-of-hormoz.webp", src: "/images/strait-of-hormoz.webp", size: 4900000 },
    { name: "US-government.webp", src: "/images/US-government.webp", size: 4100000 }
  ],
  comments: [
    { id: 1, name: "Roberto Sanchez", article: "JD Vance Leads High-Stakes Iran Talks", text: "This is a very important development for the region. I hope peace talks succeed.", date: "2026-06-24" },
    { id: 2, name: "Linda Park", article: "Climate Change Threatens Plant Species", text: "We need more articles like this! Climate action is urgent.", date: "2026-06-23" },
    { id: 3, name: "Carlos M.", article: "DACA Delays Leave Dreamers Jobless", text: "My cousin is a Dreamer. This situation is heartbreaking.", date: "2026-06-23" },
    { id: 4, name: "Anonymous", article: "Baton Rouge Mall Shooting", text: "Prayers for the victims and their families.", date: "2026-06-22" }
  ],
  slides: [
    { id: 1, title: "Breaking: Iran Nuclear Deal Talks Resume", sub: "World leaders meet in Geneva", img: "/images/jd-vance.webp", btnText: "Read More", btnLink: "" },
    { id: 2, title: "Climate Crisis: 10,000 Species at Risk", sub: "New UN report warns of mass extinction", img: "/images/Oil-gas.webp", btnText: "Read More", btnLink: "" },
    { id: 3, title: "NY Transit Crisis Deepens", sub: "$74M budget gap threatens service", img: "/images/US-government.webp", btnText: "Read More", btnLink: "" }
  ],
  staticPages: [
    { id: 1, name: "About Us", slug: "/about", status: "Published", content: "" },
    { id: 2, name: "Contact", slug: "/contact", status: "Published", content: "" },
    { id: 3, name: "Privacy Policy", slug: "/privacy", status: "Published", content: "" },
    { id: 4, name: "Terms of Use", slug: "/terms", status: "Published", content: "" },
    { id: 5, name: "Advertise With Us", slug: "/advertise", status: "Draft", content: "" }
  ],
  hpSections: [
    { id: 1, name: "Hero Section", type: "Featured", cat: "US", active: true },
    { id: 2, name: "Featured Articles", type: "Latest", cat: "All", active: true },
    { id: 3, name: "Trending Now", type: "Category", cat: "Politics", active: true },
    { id: 4, name: "Latest News", type: "Latest", cat: "All", active: true },
    { id: 5, name: "Editor's Picks", type: "Category", cat: "US", active: false },
    { id: 6, name: "Category Highlights", type: "Category", cat: "Weather", active: true },
    { id: 7, name: "Newsletter CTA", type: "Newsletter", cat: "-", active: true },
    { id: 8, name: "Most Popular", type: "Latest", cat: "All", active: false }
  ],
  hpSettings: {
    heroStyle: 'big-story',
    headlineCount: 3,
    autoplay: true,
    categoryBadge: true,
    excerptText: false
  },
  subscribers: [
    { name: "Maria Gonzalez", email: "maria@gmail.com", plan: "Pro", date: "2026-06-20", status: "Active" },
    { name: "James Wilson", email: "james@hotmail.com", plan: "Free", date: "2026-06-19", status: "Active" },
    { name: "Ana Torres", email: "ana@outlook.com", plan: "Pro", date: "2026-06-18", status: "Active" },
    { name: "David Kim", email: "david@gmail.com", plan: "Pro", date: "2026-06-17", status: "Cancelled" },
    { name: "Sofia Ruiz", email: "sofia@yahoo.com", plan: "Free", date: "2026-06-16", status: "Active" }
  ],
  sitemapSettings: {
    robotsMode: 'auto',
    customRobotsText: 'User-agent: *\nDisallow: /admin\n\nSitemap: /sitemap.xml',
    disallowedPaths: ['/admin'],
    excludedPaths: [],
    extraUrls: []
  }
};

export function DataProvider({ children }) {
  const [articles, setArticles] = useState(DEFAULTS.articles);
  const [categories, setCategories] = useState(DEFAULTS.categories);
  const [authors, setAuthors] = useState(DEFAULTS.authors);
  const [mediaFiles, setMediaFiles] = useState(DEFAULTS.mediaFiles);
  const [comments, setComments] = useState(DEFAULTS.comments);
  const [slides, setSlides] = useState(DEFAULTS.slides);
  const [staticPages, setStaticPages] = useState(DEFAULTS.staticPages);
  const [hpSections, setHpSections] = useState(DEFAULTS.hpSections);
  const [hpSettings, setHpSettings] = useState(DEFAULTS.hpSettings);
  const [subscribers, setSubscribers] = useState(DEFAULTS.subscribers);
  const [sitemapSettings, setSitemapSettings] = useState(DEFAULTS.sitemapSettings);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setArticles(loadData('lc_articles', DEFAULTS.articles));
    setCategories(loadData('lc_categories', DEFAULTS.categories));
    setAuthors(loadData('lc_authors', DEFAULTS.authors));
    setMediaFiles(loadData('lc_mediaFiles', DEFAULTS.mediaFiles));
    setComments(loadData('lc_comments', DEFAULTS.comments));
    setSlides(loadData('lc_slides', DEFAULTS.slides));
    setStaticPages(loadData('lc_staticPages', DEFAULTS.staticPages));
    setHpSections(loadData('lc_hpSections', DEFAULTS.hpSections));
    setHpSettings(loadData('lc_hpSettings', DEFAULTS.hpSettings));
    setSubscribers(loadData('lc_subscribers', DEFAULTS.subscribers));
    setSitemapSettings(loadData('lc_sitemapSettings', DEFAULTS.sitemapSettings));
    setLoaded(true);
  }, []);

  useEffect(() => { if (loaded) saveData('lc_articles', articles); }, [articles, loaded]);
  useEffect(() => { if (loaded) saveData('lc_categories', categories); }, [categories, loaded]);
  useEffect(() => { if (loaded) saveData('lc_authors', authors); }, [authors, loaded]);
  useEffect(() => { if (loaded) saveData('lc_mediaFiles', mediaFiles); }, [mediaFiles, loaded]);
  useEffect(() => { if (loaded) saveData('lc_comments', comments); }, [comments, loaded]);
  useEffect(() => { if (loaded) saveData('lc_slides', slides); }, [slides, loaded]);
  useEffect(() => { if (loaded) saveData('lc_staticPages', staticPages); }, [staticPages, loaded]);
  useEffect(() => { if (loaded) saveData('lc_hpSections', hpSections); }, [hpSections, loaded]);
  useEffect(() => { if (loaded) saveData('lc_hpSettings', hpSettings); }, [hpSettings, loaded]);
  useEffect(() => { if (loaded) saveData('lc_subscribers', subscribers); }, [subscribers, loaded]);
  useEffect(() => { if (loaded) saveData('lc_sitemapSettings', sitemapSettings); }, [sitemapSettings, loaded]);

  function addArticle(article) {
    setArticles(function (prev) {
      return [Object.assign({ id: Date.now(), date: new Date().toISOString().slice(0, 10) }, article), ...prev];
    });
  }

  function updateArticle(id, updates) {
    setArticles(function (prev) {
      return prev.map(function (a) {
        return a.id === id ? Object.assign({}, a, updates) : a;
      });
    });
  }

  function deleteArticle(id) {
    setArticles(function (prev) {
      return prev.filter(function (a) {
        return a.id !== id;
      });
    });
  }

  const CATEGORY_COLORS = ['#16a34a', '#1d4ed8', '#ea580c', '#7e22ce', '#ca8a04', '#dc2626'];

  function addCategory(name) {
    setCategories(function (prev) {
      const newCat = {
        id: Date.now(),
        name: name,
        slug: name.toLowerCase().replace(/\s+/g, '-'),
        color: CATEGORY_COLORS[prev.length % CATEGORY_COLORS.length]
      };
      return [...prev, newCat];
    });
  }

  function deleteCategory(id) {
    setCategories(function (prev) {
      return prev.filter(function (c) {
        return c.id !== id;
      });
    });
  }

  function updateCategory(id, name) {
    setCategories(function (prev) {
      return prev.map(function (c) {
        if (c.id !== id) return c;
        return Object.assign({}, c, { name: name, slug: name.toLowerCase().replace(/\s+/g, '-') });
      });
    });
  }

  function addAuthor(name, email) {
    setAuthors(function (prev) {
      return [...prev, { id: Date.now(), name: name, email: email }];
    });
  }

  function updateAuthor(id, name, email) {
    setAuthors(function (prev) {
      return prev.map(function (a) {
        return a.id === id ? Object.assign({}, a, { name: name, email: email }) : a;
      });
    });
  }

  function deleteAuthor(id) {
    setAuthors(function (prev) {
      return prev.filter(function (a) {
        return a.id !== id;
      });
    });
  }

  function approveComment(id) {
    setComments(function (prev) {
      return prev.filter(function (c) { return c.id !== id; });
    });
  }

  function deleteComment(id) {
    setComments(function (prev) {
      return prev.filter(function (c) { return c.id !== id; });
    });
  }

  function approveAllComments() {
    setComments([]);
  }

  function deleteAllComments() {
    setComments([]);
  }

  function addMediaFiles(newFiles) {
    setMediaFiles(function (prev) {
      return [...newFiles, ...prev];
    });
  }

  function deleteMediaFile(name) {
    setMediaFiles(function (prev) {
      return prev.filter(function (m) { return m.name !== name; });
    });
  }

  function deleteMediaFiles(names) {
    setMediaFiles(function (prev) {
      return prev.filter(function (m) { return names.indexOf(m.name) === -1; });
    });
  }

  function addSlide(slide) {
    setSlides(function (prev) {
      return [...prev, Object.assign({ id: Date.now() }, slide)];
    });
  }

  function updateSlide(id, updates) {
    setSlides(function (prev) {
      return prev.map(function (s) { return s.id === id ? Object.assign({}, s, updates) : s; });
    });
  }

  function deleteSlide(id) {
    setSlides(function (prev) {
      return prev.filter(function (s) { return s.id !== id; });
    });
  }

  function addStaticPage(page) {
    setStaticPages(function (prev) {
      const slug = page.slug || '/' + page.name.toLowerCase().replace(/\s+/g, '-');
      return [...prev, Object.assign({ id: Date.now() }, page, { slug: slug })];
    });
  }

  function updateStaticPage(id, updates) {
    setStaticPages(function (prev) {
      return prev.map(function (p) { return p.id === id ? Object.assign({}, p, updates) : p; });
    });
  }

  function deleteStaticPage(id) {
    setStaticPages(function (prev) {
      return prev.filter(function (p) { return p.id !== id; });
    });
  }

  function addHpSection(section) {
    setHpSections(function (prev) {
      return [...prev, Object.assign({ id: Date.now(), active: true }, section)];
    });
  }

  // Wholesale replace the sections list (used when loading saved config from
  // the server) instead of appending, which would duplicate on every mount.
  function replaceHpSections(sections) {
    setHpSections(sections);
  }

  function updateHpSection(id, key, value) {
    setHpSections(function (prev) {
      return prev.map(function (s) {
        return s.id === id ? Object.assign({}, s, { [key]: value }) : s;
      });
    });
  }

  function deleteHpSection(id) {
    setHpSections(function (prev) {
      return prev.filter(function (s) { return s.id !== id; });
    });
  }

  function updateHpSetting(key, value) {
    setHpSettings(function (prev) {
      return Object.assign({}, prev, { [key]: value });
    });
  }

  function resetHpSettings() {
    setHpSettings(DEFAULTS.hpSettings);
  }

  function updateSitemapField(field, val) {
    setSitemapSettings(function (prev) {
      return Object.assign({}, prev, { [field]: val });
    });
  }

  function addToSitemapList(listField, value) {
    setSitemapSettings(function (prev) {
      return Object.assign({}, prev, { [listField]: [...prev[listField], value] });
    });
  }

  function updateSitemapListItem(listField, index, value) {
    setSitemapSettings(function (prev) {
      const list = prev[listField].slice();
      list[index] = value;
      return Object.assign({}, prev, { [listField]: list });
    });
  }

  function deleteSitemapListItem(listField, index) {
    setSitemapSettings(function (prev) {
      const list = prev[listField].slice();
      list.splice(index, 1);
      return Object.assign({}, prev, { [listField]: list });
    });
  }

  const value = {
    articles: articles,
    categories: categories,
    authors: authors,
    mediaFiles: mediaFiles,
    comments: comments,
    slides: slides,
    staticPages: staticPages,
    hpSections: hpSections,
    hpSettings: hpSettings,
    subscribers: subscribers,
    sitemapSettings: sitemapSettings,
    addArticle: addArticle,
    updateArticle: updateArticle,
    deleteArticle: deleteArticle,
    addCategory: addCategory,
    deleteCategory: deleteCategory,
    updateCategory: updateCategory,
    addAuthor: addAuthor,
    updateAuthor: updateAuthor,
    deleteAuthor: deleteAuthor,
    approveComment: approveComment,
    deleteComment: deleteComment,
    approveAllComments: approveAllComments,
    deleteAllComments: deleteAllComments,
    addMediaFiles: addMediaFiles,
    deleteMediaFile: deleteMediaFile,
    deleteMediaFiles: deleteMediaFiles,
    addSlide: addSlide,
    updateSlide: updateSlide,
    deleteSlide: deleteSlide,
    addStaticPage: addStaticPage,
    updateStaticPage: updateStaticPage,
    deleteStaticPage: deleteStaticPage,
    addHpSection: addHpSection,
    replaceHpSections: replaceHpSections,
    updateHpSection: updateHpSection,
    deleteHpSection: deleteHpSection,
    updateHpSetting: updateHpSetting,
    resetHpSettings: resetHpSettings,
    updateSitemapField: updateSitemapField,
    addToSitemapList: addToSitemapList,
    updateSitemapListItem: updateSitemapListItem,
    deleteSitemapListItem: deleteSitemapListItem,
    setCategories: setCategories,
    setAuthors: setAuthors
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}