const express = require('express');
const { getFooterConfig, saveFooterConfig } = require('../controllers/footerConfigController');
const adminVerify = require('../middleware/adminVerify');

const router = express.Router();

router.use(adminVerify);

router.get('/', getFooterConfig);
router.put('/', saveFooterConfig);

module.exports = router;
