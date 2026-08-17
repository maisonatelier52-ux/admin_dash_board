const jwt = require('jsonwebtoken');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const AdminUser = require('../models/AdminUser');

function extractToken(req) {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) return header.slice(7).trim();
  if (req.cookies && req.cookies.token) return req.cookies.token;
  return null;
}

/**
 * Protects every admin route.
 * - Decodes the JWT
 * - Verifies the token belongs to a real, active AdminUser
 * - Attaches the admin document to req.admin on success
 */
const adminVerify = asyncHandler(async (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    throw new ApiError(401, 'Not authorized — admin token missing');
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    throw new ApiError(401, 'Not authorized — invalid or expired admin token');
  }

  const admin = await AdminUser.findById(decoded.id);
  if (!admin || !admin.isActive) {
    throw new ApiError(403, 'Forbidden — admin account not found or disabled');
  }

  req.admin = admin;
  next();
});

module.exports = adminVerify;
module.exports.extractToken = extractToken;
