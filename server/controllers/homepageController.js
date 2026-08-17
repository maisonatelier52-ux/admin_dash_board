const HomepageConfig = require('../models/HomepageConfig');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { sendSuccess } = require('../utils/apiResponse');

// There is always exactly one config document. Create it on first access
// if it doesn't exist yet (brand-new site).
async function getOrCreateConfig() {
  let config = await HomepageConfig.findOne();
  if (!config) {
    config = await HomepageConfig.create({ blocks: [] });
  }
  return config;
}

// GET /api/admin/homepage
exports.getHomepage = asyncHandler(async (req, res) => {
  const config = await getOrCreateConfig();
  sendSuccess(res, { data: config.toSafeObject() });
});

// PUT /api/admin/homepage  (body: { blocks?: [...], hpSections?: [...], hpSettings?: {...} })
exports.saveHomepage = asyncHandler(async (req, res) => {
  const { blocks, hpSections, hpSettings } = req.body;

  const config = await getOrCreateConfig();

  if (blocks !== undefined) {
    if (!Array.isArray(blocks)) {
      throw new ApiError(400, 'blocks must be an array.');
    }
    config.blocks = blocks;
  }
  if (hpSections !== undefined) {
    if (!Array.isArray(hpSections)) {
      throw new ApiError(400, 'hpSections must be an array.');
    }
    config.hpSections = hpSections;
  }
  if (hpSettings !== undefined) {
    if (typeof hpSettings !== 'object' || hpSettings === null || Array.isArray(hpSettings)) {
      throw new ApiError(400, 'hpSettings must be an object.');
    }
    config.hpSettings = hpSettings;
  }

  await config.save();

  sendSuccess(res, { message: 'Homepage saved.', data: config.toSafeObject() });
});