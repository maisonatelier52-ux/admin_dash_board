const PageBuilderConfig = require('../models/PageBuilderConfig');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { sendSuccess } = require('../utils/apiResponse');

const VALID_TYPES = ['article', 'category', 'author'];

async function getOrCreateConfig(type) {
  let config = await PageBuilderConfig.findOne({ type });
  if (!config) {
    config = await PageBuilderConfig.create({ type, data: {} });
  }
  return config;
}

function assertValidType(type) {
  if (!VALID_TYPES.includes(type)) {
    throw new ApiError(400, `Invalid page builder type: ${type}`);
  }
}

// GET /api/admin/page-builder/:type   (type = article | category | author)
exports.getPageBuilderConfig = asyncHandler(async (req, res) => {
  const { type } = req.params;
  assertValidType(type);

  const config = await getOrCreateConfig(type);
  sendSuccess(res, { data: config.toSafeObject() });
});

// PUT /api/admin/page-builder/:type   (body: the full builder state object)
exports.savePageBuilderConfig = asyncHandler(async (req, res) => {
  const { type } = req.params;
  assertValidType(type);

  const data = req.body;
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    throw new ApiError(400, 'Request body must be an object.');
  }

  const config = await getOrCreateConfig(type);
  config.data = data;
  await config.save();

  sendSuccess(res, { message: 'Page builder config saved.', data: config.toSafeObject() });
});
