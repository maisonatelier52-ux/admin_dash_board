const express = require('express');
const {
  getStaticPages,
  createStaticPage,
  updateStaticPage,
  deleteStaticPage
} = require('../controllers/staticPageController');
const adminVerify = require('../middleware/adminVerify');

const router = express.Router();

router.use(adminVerify);

router.get('/', getStaticPages);
router.post('/', createStaticPage);
router.put('/:id', updateStaticPage);
router.delete('/:id', deleteStaticPage);

module.exports = router;