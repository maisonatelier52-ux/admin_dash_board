const jwt = require('jsonwebtoken');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { sendSuccess } = require('../utils/apiResponse');
const AdminUser = require('../models/AdminUser');

function signToken(id, role) {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

// @desc    Admin login
// @route   POST /api/auth/login
// @access  Public
const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, 'Email and password are required');
  }

  const admin = await AdminUser.findOne({ email: email.toLowerCase().trim() }).select('+password');
  if (!admin || !admin.isActive) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password');
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  const token = signToken(admin._id, admin.role);

  return sendSuccess(res, {
    message: 'Login successful',
    data: { token, admin: admin.toSafeObject() },
  });
});

// @desc    Get logged-in admin profile
// @route   GET /api/auth/me
// @access  Private (admin)
const getMe = asyncHandler(async (req, res) => {
  return sendSuccess(res, { data: req.admin.toSafeObject() });
});

// @desc    Change own password
// @route   PUT /api/auth/change-password
// @access  Private (admin)
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    throw new ApiError(400, 'Current and new password are required');
  }
  if (newPassword.length < 6) {
    throw new ApiError(400, 'New password must be at least 6 characters');
  }

  const admin = await AdminUser.findById(req.admin._id).select('+password');
  const isMatch = await admin.comparePassword(currentPassword);
  if (!isMatch) throw new ApiError(401, 'Current password is incorrect');

  admin.password = newPassword;
  await admin.save();

  return sendSuccess(res, { message: 'Password updated successfully' });
});

// @desc    Logout (stateless JWT — client discards the token; kept for symmetry)
// @route   POST /api/auth/logout
// @access  Public
const logoutAdmin = asyncHandler(async (req, res) => {
  return sendSuccess(res, { message: 'Logged out' });
});

module.exports = { loginAdmin, getMe, changePassword, logoutAdmin };
