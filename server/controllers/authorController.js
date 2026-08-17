const Author = require('../models/Author');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { sendSuccess } = require('../utils/apiResponse');

// GET /api/admin/authors
exports.getAuthors = asyncHandler(async (req, res) => {
  const authors = await Author.find().sort({ name: 1 });
  sendSuccess(res, { data: authors.map((a) => a.toSafeObject()) });
});

// POST /api/admin/authors
exports.createAuthor = asyncHandler(async (req, res) => {
  const { name, email, slug, gender, location, category, role, bio, aboutLong, image } = req.body;
  if (!name || !name.trim() || !email || !email.trim()) {
    throw new ApiError(400, 'Name and email are required.');
  }

  const author = await Author.create({
    name: name.trim(),
    email: email.trim(),
    slug: slug || '',
    gender: gender || '',
    location: location || '',
    category: category || '',
    bio: bio || '',
    role: role || '',
    aboutLong: aboutLong || '',
    image: image || ''
  });
  sendSuccess(res, { statusCode: 201, message: 'Author created.', data: author.toSafeObject() });
});

// PUT /api/admin/authors/:id
exports.updateAuthor = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, email, slug, gender, location, category, role, bio, aboutLong, image } = req.body;

  const author = await Author.findById(id);
  if (!author) {
    throw new ApiError(404, 'Author not found.');
  }

  if (name && name.trim()) author.name = name.trim();
  if (email && email.trim()) author.email = email.trim();
  if (slug !== undefined && slug.trim()) author.slug = slug.trim();
  if (gender !== undefined) author.gender = gender;
  if (location !== undefined) author.location = location;
  if (category !== undefined) author.category = category;
  if (bio !== undefined) author.bio = bio;
  if (role !== undefined) author.role = role;
  if (aboutLong !== undefined) author.aboutLong = aboutLong;
  if (image !== undefined) author.image = image;

  await author.save();
  sendSuccess(res, { message: 'Author updated.', data: author.toSafeObject() });
});

// DELETE /api/admin/authors/:id
exports.deleteAuthor = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const author = await Author.findById(id);
  if (!author) {
    throw new ApiError(404, 'Author not found.');
  }
  await author.deleteOne();
  sendSuccess(res, { message: 'Author deleted.' });
});

// ─── Public (no-auth) endpoints for the live site ──────────────────────────

// GET /api/public/authors
exports.getPublicAuthors = asyncHandler(async (req, res) => {
  const authors = await Author.find().sort({ name: 1 });
  sendSuccess(res, { data: authors.map((a) => a.toSafeObject()) });
});

// GET /api/public/authors/:slug
exports.getPublicAuthorBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;
  const author = await Author.findOne({ slug });

  if (!author) {
    throw new ApiError(404, 'Author not found.');
  }

  sendSuccess(res, { data: author.toSafeObject() });
});
