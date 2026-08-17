const Article = require('../models/Article');
const Category = require('../models/Category');
const Author = require('../models/Author');
const Media = require('../models/Media');
const Slide = require('../models/Slide');
const StaticPage = require('../models/StaticPage');
const ActivityLog = require('../models/ActivityLog');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

// Returns a 'YYYY-MM-DD' string N days ago, used to bucket the last-7-days chart.
function isoDaysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

/**
 * GET /api/dashboard/stats
 * Aggregate counts + a 7-day articles-published chart + top categories,
 * all derived from real documents (no mock data).
 */
const getDashboardStats = asyncHandler(async (req, res) => {
  const [articleCount, categoryCount, authorCount, mediaCount, slideCount, staticPageCount, articles] =
    await Promise.all([
      Article.countDocuments(),
      Category.countDocuments(),
      Author.countDocuments(),
      Media.countDocuments(),
      Slide.countDocuments(),
      StaticPage.countDocuments(),
      Article.find().select('category status date').lean()
    ]);

  const publishedCount = articles.filter((a) => a.status === 'Published').length;
  const draftCount = articles.filter((a) => a.status === 'Draft').length;

  // Last 7 days: how many articles were dated each day.
  const days = [];
  for (let i = 6; i >= 0; i -= 1) {
    const day = isoDaysAgo(i);
    const count = articles.filter((a) => a.date === day).length;
    days.push({ date: day, count });
  }

  // Top categories by article count.
  const categoryCounts = {};
  articles.forEach((a) => {
    const key = a.category || 'Uncategorized';
    categoryCounts[key] = (categoryCounts[key] || 0) + 1;
  });
  const topCategories = Object.entries(categoryCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return sendSuccess(res, {
    message: 'Dashboard stats fetched.',
    data: {
      counts: {
        articles: articleCount,
        categories: categoryCount,
        authors: authorCount,
        media: mediaCount,
        slides: slideCount,
        staticPages: staticPageCount,
        published: publishedCount,
        drafts: draftCount
      },
      articlesLast7Days: days,
      topCategories
    }
  });
});

/**
 * GET /api/dashboard/activity
 * Most recent admin actions, newest first.
 */
const getRecentActivity = asyncHandler(async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit, 10) || 10, 50);
  const logs = await ActivityLog.find().sort({ createdAt: -1 }).limit(limit);
  return sendSuccess(res, {
    message: 'Recent activity fetched.',
    data: logs.map((l) => l.toSafeObject())
  });
});

module.exports = { getDashboardStats, getRecentActivity };
