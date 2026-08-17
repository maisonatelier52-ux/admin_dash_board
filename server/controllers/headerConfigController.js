const HeaderConfig = require('../models/HeaderConfig');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { sendSuccess } = require('../utils/apiResponse');

async function getOrCreateConfig() {
  let config = await HeaderConfig.findOne();
  if (!config) {
    config = await HeaderConfig.create({ data: {} });
  }
  return config;
}

// GET /api/admin/header  (also used publicly, no sensitive data here)
exports.getHeaderConfig = asyncHandler(async (req, res) => {
  const config = await getOrCreateConfig();
  sendSuccess(res, { data: config.toSafeObject() });
});

// PUT /api/admin/header  (body: the full header builder state object)
exports.saveHeaderConfig = asyncHandler(async (req, res) => {
  const data = req.body;
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    throw new ApiError(400, 'Request body must be an object.');
  }

  const config = await getOrCreateConfig();
  config.data = data;
  await config.save();

  sendSuccess(res, { message: 'Header saved.', data: config.toSafeObject() });
});
