const express = require('express');
const { getHomepage, saveHomepage } = require('../controllers/homepageController');
const adminVerify = require('../middleware/adminVerify');

const router = express.Router();

router.use(adminVerify);

router.get('/', getHomepage);
router.put('/', saveHomepage);

module.exports = router;