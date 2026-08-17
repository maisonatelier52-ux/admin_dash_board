const multer = require('multer');

// Keep uploaded files in memory (as a Buffer) so we can stream them
// straight to Cloudinary without ever writing a temp file to disk.
const storage = multer.memoryStorage();

function fileFilter(req, file, cb) {
  const allowed = /^(image|video)\//;
  if (allowed.test(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only image and video files are allowed.'));
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB, matches the admin panel's own label
});

module.exports = upload;