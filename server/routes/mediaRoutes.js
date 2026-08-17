const express = require('express');
const {
  getMedia,
  uploadMedia,
  deleteMedia,
  deleteManyMedia
} = require('../controllers/mediaController');
const adminVerify = require('../middleware/adminVerify');
const upload = require('../middleware/upload');

const router = express.Router();

router.use(adminVerify);

router.get('/', getMedia);
router.post('/upload', upload.array('files', 20), uploadMedia);
router.delete('/:id', deleteMedia);
router.delete('/', deleteManyMedia);

module.exports = router;