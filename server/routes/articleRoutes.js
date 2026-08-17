const express = require('express');
const router = express.Router();
const adminVerify = require('../middleware/adminVerify');
const {
  getArticles,
  createArticle,
  updateArticle,
  deleteArticle
} = require('../controllers/articleController');

router.use(adminVerify);

router.get('/', getArticles);
router.post('/', createArticle);
router.put('/:id', updateArticle);
router.delete('/:id', deleteArticle);

module.exports = router;