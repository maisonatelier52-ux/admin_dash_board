const Article = require('../models/Article');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { sendSuccess } = require('../utils/apiResponse');
const { logActivity } = require('../utils/activityLogger');

// GET /api/admin/articles
exports.getArticles = asyncHandler(async (req, res) => {
  const articles = await Article.find().sort({ createdAt: -1 });
  sendSuccess(res, { data: articles.map((a) => a.toSafeObject()) });
});

// POST /api/admin/articles
exports.createArticle = asyncHandler(async (req, res) => {
  const { title, content, category, author, status, image, excerpt } = req.body;

  if (!title || !title.trim()) {
    throw new ApiError(400, 'Title is required.');
  }

  const article = await Article.create({
    title: title.trim(),
    content: content || '',
    category: category || '',
    author: author || '',
    status: status || 'Published',
    image: image || '',
    excerpt: excerpt || ''
  });

  sendSuccess(res, {
    data: article.toSafeObject(),
    message: 'Article created.',
    statusCode: 201
  });

  logActivity({
    action: 'created',
    entityType: 'article',
    entityName: article.title,
    adminName: (req.admin && req.admin.name) || 'Admin'
  });
});

// PUT /api/admin/articles/:id
exports.updateArticle = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, content, category, author, status, image, excerpt } = req.body;

  const article = await Article.findById(id);
  if (!article) {
    throw new ApiError(404, 'Article not found.');
  }

  if (title !== undefined) article.title = title.trim();
  if (content !== undefined) article.content = content;
  if (category !== undefined) article.category = category;
  if (author !== undefined) article.author = author;
  if (status !== undefined) article.status = status;
  if (image !== undefined) article.image = image;
  if (excerpt !== undefined) article.excerpt = excerpt;

  await article.save();

  sendSuccess(res, {
    data: article.toSafeObject(),
    message: 'Article updated.'
  });

  logActivity({
    action: 'updated',
    entityType: 'article',
    entityName: article.title,
    adminName: (req.admin && req.admin.name) || 'Admin'
  });
});

// DELETE /api/admin/articles/:id
exports.deleteArticle = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const article = await Article.findByIdAndDelete(id);

  if (!article) {
    throw new ApiError(404, 'Article not found.');
  }

  sendSuccess(res, { message: 'Article deleted.' });

  logActivity({
    action: 'deleted',
    entityType: 'article',
    entityName: article.title,
    adminName: (req.admin && req.admin.name) || 'Admin'
  });
});

// ─── Public (no-auth) endpoints for the live site ──────────────────────────

// GET /api/public/articles?category=Business&limit=20
exports.getPublicArticles = asyncHandler(async (req, res) => {
  const { category, limit } = req.query;
  const query = { status: 'Published' };
  if (category) {
    query.category = new RegExp(`^${category}$`, 'i');
  }

  let cursor = Article.find(query).sort({ createdAt: -1 });
  if (limit) cursor = cursor.limit(Number(limit) || 20);

  const articles = await cursor;
  sendSuccess(res, { data: articles.map((a) => a.toSafeObject()) });
});

// GET /api/public/articles/:slug
exports.getPublicArticleBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;
  const article = await Article.findOne({ slug, status: 'Published' });

  if (!article) {
    throw new ApiError(404, 'Article not found.');
  }

  sendSuccess(res, { data: article.toSafeObject() });
});