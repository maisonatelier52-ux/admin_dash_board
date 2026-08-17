const express = require('express');
const { getPageBuilderConfig, savePageBuilderConfig } = require('../controllers/pageBuilderConfigController');
const adminVerify = require('../middleware/adminVerify');

const router = express.Router();

router.use(adminVerify);

router.get('/:type', getPageBuilderConfig);
router.put('/:type', savePageBuilderConfig);

module.exports = router;
