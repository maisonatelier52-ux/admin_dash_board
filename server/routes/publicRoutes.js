const express = require('express');

const { getPublicArticles, getPublicArticleBySlug } = require('../controllers/articleController');
const { getPublicCategories, getPublicCategoryBySlug } = require('../controllers/categoryController');
const { getPublicAuthors, getPublicAuthorBySlug } = require('../controllers/authorController');
const { getHomepage } = require('../controllers/homepageController');
const { getHeaderConfig } = require('../controllers/headerConfigController');
const { getFooterConfig } = require('../controllers/footerConfigController');
const { getPageBuilderConfig } = require('../controllers/pageBuilderConfigController');
const { subscribe } = require('../controllers/subscriberController');

const router = express.Router();

// ─── Articles ───────────────────────────────────────────────────────────────
router.get('/articles', getPublicArticles);
router.get('/articles/:slug', getPublicArticleBySlug);

// ─── Categories ─────────────────────────────────────────────────────────────
router.get('/categories', getPublicCategories);
router.get('/categories/:slug', getPublicCategoryBySlug);

// ─── Authors ─────────────────────────────────────────────────────────────────
router.get('/authors', getPublicAuthors);
router.get('/authors/:slug', getPublicAuthorBySlug);

// ─── Site configuration (homepage / header / footer / page builders) ───────
router.get('/homepage', getHomepage);
router.get('/header', getHeaderConfig);
router.get('/footer', getFooterConfig);
router.get('/page-builder/:type', getPageBuilderConfig);

// ─── Newsletter signup ───────────────────────────────────────────────────────
router.post('/subscribe', subscribe);

module.exports = router;
