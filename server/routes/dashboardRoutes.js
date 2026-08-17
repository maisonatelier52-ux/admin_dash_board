const express = require('express');
const { getDashboardStats, getRecentActivity } = require('../controllers/dashboardController');
const adminVerify = require('../middleware/adminVerify');

const router = express.Router();

router.use(adminVerify);

router.get('/stats', getDashboardStats);
router.get('/activity', getRecentActivity);

module.exports = router;
