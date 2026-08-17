const Slide = require('../models/Slide');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { sendSuccess } = require('../utils/apiResponse');

// GET /api/admin/slides
exports.getSlides = asyncHandler(async (req, res) => {
  const slides = await Slide.find().sort({ order: 1, createdAt: 1 });
  sendSuccess(res, { data: slides.map((s) => s.toSafeObject()) });
});

// POST /api/admin/slides
exports.createSlide = asyncHandler(async (req, res) => {
  const { title, sub, img, btnText, btnLink } = req.body;
  if (!title || !title.trim()) {
    throw new ApiError(400, 'Slide title is required.');
  }

  const count = await Slide.countDocuments();
  const slide = await Slide.create({
    title: title.trim(),
    sub: sub || '',
    img: img || '',
    btnText: btnText || '',
    btnLink: btnLink || '',
    order: count
  });

  sendSuccess(res, { statusCode: 201, message: 'Slide added.', data: slide.toSafeObject() });
});

// PUT /api/admin/slides/:id
exports.updateSlide = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, sub, img, btnText, btnLink } = req.body;

  const slide = await Slide.findById(id);
  if (!slide) {
    throw new ApiError(404, 'Slide not found.');
  }

  if (title !== undefined) slide.title = title.trim();
  if (sub !== undefined) slide.sub = sub;
  if (img !== undefined) slide.img = img;
  if (btnText !== undefined) slide.btnText = btnText;
  if (btnLink !== undefined) slide.btnLink = btnLink;

  await slide.save();
  sendSuccess(res, { message: 'Slide updated.', data: slide.toSafeObject() });
});

// DELETE /api/admin/slides/:id
exports.deleteSlide = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const slide = await Slide.findById(id);
  if (!slide) {
    throw new ApiError(404, 'Slide not found.');
  }
  await slide.deleteOne();
  sendSuccess(res, { message: 'Slide deleted.' });
});