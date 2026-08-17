const Category = require('../models/Category');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { sendSuccess } = require('../utils/apiResponse');

function slugify(name) {
  return name.toLowerCase().trim().replace(/\s+/g, '-');
}

// GET /api/admin/categories
exports.getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ name: 1 });
  sendSuccess(res, { data: categories.map((c) => c.toSafeObject()) });
});

// POST /api/admin/categories
exports.createCategory = asyncHandler(async (req, res) => {
  const { name } = req.body;
  if (!name || !name.trim()) {
    throw new ApiError(400, 'Category name is required.');
  }

  const category = await Category.create({
    name: name.trim(),
    slug: slugify(name)
  });

  sendSuccess(res, { statusCode: 201, message: 'Category created.', data: category.toSafeObject() });
});

// PUT /api/admin/categories/:id
exports.updateCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  const category = await Category.findById(id);
  if (!category) {
    throw new ApiError(404, 'Category not found.');
  }

  if (name && name.trim()) {
    category.name = name.trim();
    category.slug = slugify(name);
  }

  await category.save();
  sendSuccess(res, { message: 'Category updated.', data: category.toSafeObject() });
});

// DELETE /api/admin/categories/:id
exports.deleteCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const category = await Category.findById(id);
  if (!category) {
    throw new ApiError(404, 'Category not found.');
  }
  await category.deleteOne();
  sendSuccess(res, { message: 'Category deleted.' });
});

// ─── Public (no-auth) endpoints for the live site ──────────────────────────

// GET /api/public/categories
exports.getPublicCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ name: 1 });
  sendSuccess(res, { data: categories.map((c) => c.toSafeObject()) });
});

// GET /api/public/categories/:slug
exports.getPublicCategoryBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;
  const category = await Category.findOne({ slug });

  if (!category) {
    throw new ApiError(404, 'Category not found.');
  }

  sendSuccess(res, { data: category.toSafeObject() });
});