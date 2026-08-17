const AdminUser = require('../models/AdminUser');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { sendSuccess } = require('../utils/apiResponse');

// GET /api/admin/users
const getAdminUsers = asyncHandler(async (req, res) => {
  const users = await AdminUser.find().sort({ createdAt: 1 });
  return sendSuccess(res, { data: users.map((u) => u.toSafeObject()) });
});

// POST /api/admin/users
const createAdminUser = asyncHandler(async (req, res) => {
  const { name, email, password, role, accessPages } = req.body;

  if (!name || !email || !password) {
    throw new ApiError(400, 'Name, email and password are required.');
  }

  const existing = await AdminUser.findOne({ email: email.toLowerCase().trim() });
  if (existing) {
    throw new ApiError(409, 'A user with that email already exists.');
  }

  const user = await AdminUser.create({
    name,
    email,
    password,
    role: role === 'superadmin' ? 'superadmin' : 'admin',
    accessPages: Array.isArray(accessPages) ? accessPages : [],
  });

  return sendSuccess(res, {
    data: user.toSafeObject(),
    message: 'User created.',
    statusCode: 201,
  });
});

// PUT /api/admin/users/:id
const updateAdminUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, email, password, role, accessPages, isActive } = req.body;

  const user = await AdminUser.findById(id);
  if (!user) {
    throw new ApiError(404, 'User not found.');
  }

  // A user can never demote or deactivate themself out of the panel by accident.
  const isSelf = String(req.admin._id) === String(user._id);

  if (name !== undefined) user.name = name;
  if (email !== undefined) user.email = email;
  if (password) user.password = password;
  if (role !== undefined && !isSelf) user.role = role === 'superadmin' ? 'superadmin' : 'admin';
  if (Array.isArray(accessPages)) user.accessPages = accessPages;
  if (isActive !== undefined && !isSelf) user.isActive = !!isActive;

  await user.save();

  return sendSuccess(res, { data: user.toSafeObject(), message: 'User updated.' });
});

// DELETE /api/admin/users/:id
const deleteAdminUser = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (String(req.admin._id) === String(id)) {
    throw new ApiError(400, 'You cannot delete your own account.');
  }

  const user = await AdminUser.findById(id);
  if (!user) {
    throw new ApiError(404, 'User not found.');
  }

  const remainingSuperadmins = await AdminUser.countDocuments({ role: 'superadmin', _id: { $ne: id } });
  if (user.role === 'superadmin' && remainingSuperadmins === 0) {
    throw new ApiError(400, 'Cannot delete the last remaining Super Admin.');
  }

  await user.deleteOne();

  return sendSuccess(res, { message: 'User deleted.' });
});

module.exports = { getAdminUsers, createAdminUser, updateAdminUser, deleteAdminUser };
