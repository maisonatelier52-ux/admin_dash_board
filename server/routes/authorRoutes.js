const express = require('express');
const {
  getAuthors,
  createAuthor,
  updateAuthor,
  deleteAuthor
} = require('../controllers/authorController');
const adminVerify = require('../middleware/adminVerify');

const router = express.Router();

router.use(adminVerify);

router.get('/', getAuthors);
router.post('/', createAuthor);
router.put('/:id', updateAuthor);
router.delete('/:id', deleteAuthor);

module.exports = router;