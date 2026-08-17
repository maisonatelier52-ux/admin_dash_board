const express = require('express');
const { getHeaderConfig, saveHeaderConfig } = require('../controllers/headerConfigController');
const adminVerify = require('../middleware/adminVerify');

const router = express.Router();

router.use(adminVerify);

router.get('/', getHeaderConfig);
router.put('/', saveHeaderConfig);

module.exports = router;
