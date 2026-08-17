const StaticPage = require('../models/StaticPage');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { sendSuccess } = require('../utils/apiResponse');

function slugify(name) {
  return '/' + name.toLowerCase().trim().replace(/\s+/g, '-');
}

// GET /api/admin/pages
exports.getStaticPages = asyncHandler(async (req, res) => {
  const pages = await StaticPage.find().sort({ name: 1 });
  sendSuccess(res, { data: pages.map((p) => p.toSafeObject()) });
});

// POST /api/admin/pages
exports.createStaticPage = asyncHandler(async (req, res) => {
  const { name, slug, content, status } = req.body;
  if (!name || !name.trim()) {
    throw new ApiError(400, 'Page title is required.');
  }

  const page = await StaticPage.create({
    name: name.trim(),
    slug: (slug && slug.trim()) || slugify(name),
    content: content || '',
    status: status || 'Published'
  });

  sendSuccess(res, { statusCode: 201, message: 'Page created.', data: page.toSafeObject() });
});

// PUT /api/admin/pages/:id
exports.updateStaticPage = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, slug, content, status } = req.body;

  const page = await StaticPage.findById(id);
  if (!page) {
    throw new ApiError(404, 'Page not found.');
  }

  if (name !== undefined) page.name = name.trim();
  if (slug !== undefined && slug.trim()) page.slug = slug.trim();
  if (content !== undefined) page.content = content;
  if (status !== undefined) page.status = status;

  await page.save();
  sendSuccess(res, { message: 'Page updated.', data: page.toSafeObject() });
});

// DELETE /api/admin/pages/:id
exports.deleteStaticPage = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const page = await StaticPage.findById(id);
  if (!page) {
    throw new ApiError(404, 'Page not found.');
  }
  await page.deleteOne();
  sendSuccess(res, { message: 'Page deleted.' });
});