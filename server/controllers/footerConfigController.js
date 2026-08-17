const FooterConfig = require('../models/FooterConfig');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { sendSuccess } = require('../utils/apiResponse');

async function getOrCreateConfig() {
  let config = await FooterConfig.findOne();
  if (!config) {
    config = await FooterConfig.create({ data: {} });
  }
  return config;
}

// GET /api/admin/footer  (also used publicly, no sensitive data here)
exports.getFooterConfig = asyncHandler(async (req, res) => {
  const config = await getOrCreateConfig();
  sendSuccess(res, { data: config.toSafeObject() });
});

// PUT /api/admin/footer  (body: the full footer builder state object)
exports.saveFooterConfig = asyncHandler(async (req, res) => {
  const data = req.body;
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    throw new ApiError(400, 'Request body must be an object.');
  }

  const config = await getOrCreateConfig();
  config.data = data;
  await config.save();

  sendSuccess(res, { message: 'Footer saved.', data: config.toSafeObject() });
});
