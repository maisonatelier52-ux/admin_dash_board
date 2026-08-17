const express = require('express');
const { getSubscribers, deleteSubscriber } = require('../controllers/subscriberController');
const adminVerify = require('../middleware/adminVerify');

const router = express.Router();

router.use(adminVerify);

router.get('/', getSubscribers);
router.delete('/:id', deleteSubscriber);

module.exports = router;
