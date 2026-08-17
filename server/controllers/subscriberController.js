const Subscriber = require('../models/Subscriber');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { sendSuccess } = require('../utils/apiResponse');

const VALID_SOURCES = ['header', 'footer', 'sidebar', 'cms-page', 'unknown'];

// POST /api/public/subscribe  (no auth — called from the live site's newsletter forms)
const subscribe = asyncHandler(async (req, res) => {
  const { email, source } = req.body;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new ApiError(400, 'Please enter a valid email address.');
  }

  const normalizedEmail = email.toLowerCase().trim();
  const normalizedSource = VALID_SOURCES.includes(source) ? source : 'unknown';

  const existing = await Subscriber.findOne({ email: normalizedEmail });
  if (existing) {
    return sendSuccess(res, { message: 'You\u2019re already subscribed!', data: existing.toSafeObject() });
  }

  const subscriber = await Subscriber.create({ email: normalizedEmail, source: normalizedSource });
  return sendSuccess(res, {
    message: 'Subscribed successfully!',
    data: subscriber.toSafeObject(),
    statusCode: 201,
  });
});

// GET /api/admin/subscribers?search=
const getSubscribers = asyncHandler(async (req, res) => {
  const { search } = req.query;
  const query = {};
  if (search) {
    query.email = new RegExp(search.trim(), 'i');
  }

  const subscribers = await Subscriber.find(query).sort({ createdAt: -1 });
  return sendSuccess(res, { data: subscribers.map((s) => s.toSafeObject()) });
});

// DELETE /api/admin/subscribers/:id
const deleteSubscriber = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const subscriber = await Subscriber.findById(id);
  if (!subscriber) {
    throw new ApiError(404, 'Subscriber not found.');
  }
  await subscriber.deleteOne();
  return sendSuccess(res, { message: 'Subscriber removed.' });
});

module.exports = { subscribe, getSubscribers, deleteSubscriber };
