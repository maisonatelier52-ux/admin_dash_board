const express = require('express');
const {
  getSlides,
  createSlide,
  updateSlide,
  deleteSlide
} = require('../controllers/slideController');
const adminVerify = require('../middleware/adminVerify');

const router = express.Router();

router.use(adminVerify);

router.get('/', getSlides);
router.post('/', createSlide);
router.put('/:id', updateSlide);
router.delete('/:id', deleteSlide);

module.exports = router;