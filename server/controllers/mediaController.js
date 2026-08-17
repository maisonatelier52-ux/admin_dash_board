const Media = require('../models/Media');
const cloudinary = require('../config/cloudinary');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { sendSuccess } = require('../utils/apiResponse');

// Uploads one file buffer to Cloudinary and resolves with its result info
function uploadBufferToCloudinary(file) {
  return new Promise((resolve, reject) => {
    const resourceType = file.mimetype.startsWith('video/') ? 'video' : 'image';
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'admin_panel_media', resource_type: resourceType },
      (error, result) => {
        if (error) return reject(error);
        resolve({ result, resourceType });
      }
    );
    stream.end(file.buffer);
  });
}

// GET /api/admin/media
exports.getMedia = asyncHandler(async (req, res) => {
  const files = await Media.find().sort({ createdAt: -1 });
  sendSuccess(res, { data: files.map((m) => m.toSafeObject()) });
});

// POST /api/admin/media/upload  (multipart/form-data, field name "files")
exports.uploadMedia = asyncHandler(async (req, res) => {
  const files = req.files || [];
  if (files.length === 0) {
    throw new ApiError(400, 'No files were uploaded.');
  }

  const uploaded = [];
  for (const file of files) {
    const { result, resourceType } = await uploadBufferToCloudinary(file);
    const media = await Media.create({
      name: file.originalname,
      url: result.secure_url,
      publicId: result.public_id,
      size: file.size,
      type: resourceType
    });
    uploaded.push(media.toSafeObject());
  }

  sendSuccess(res, { statusCode: 201, message: uploaded.length + ' file(s) uploaded.', data: uploaded });
});

// DELETE /api/admin/media/:id
exports.deleteMedia = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const media = await Media.findById(id);
  if (!media) {
    throw new ApiError(404, 'File not found.');
  }

  await cloudinary.uploader.destroy(media.publicId, { resource_type: media.type });
  await media.deleteOne();

  sendSuccess(res, { message: 'File deleted.' });
});

// DELETE /api/admin/media  (bulk delete, body: { ids: [...] })
exports.deleteManyMedia = asyncHandler(async (req, res) => {
  const { ids } = req.body;
  if (!Array.isArray(ids) || ids.length === 0) {
    throw new ApiError(400, 'No file ids provided.');
  }

  const files = await Media.find({ _id: { $in: ids } });
  for (const media of files) {
    await cloudinary.uploader.destroy(media.publicId, { resource_type: media.type });
  }
  await Media.deleteMany({ _id: { $in: ids } });

  sendSuccess(res, { message: files.length + ' file(s) deleted.' });
});