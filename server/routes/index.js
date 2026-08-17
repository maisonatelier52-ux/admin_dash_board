const express = require('express');

const authRoutes = require('./authRoutes');
const articleRoutes = require('./articleRoutes');
const categoryRoutes = require('./categoryRoutes');
const authorRoutes = require('./authorRoutes');
const mediaRoutes = require('./mediaRoutes');
const slideRoutes = require('./slideRoutes');
const staticPageRoutes = require('./staticPageRoutes');
const homepageRoutes = require('./homepageRoutes');
const headerConfigRoutes = require('./headerConfigRoutes');
const footerConfigRoutes = require('./footerConfigRoutes');
const pageBuilderConfigRoutes = require('./pageBuilderConfigRoutes');
const dashboardRoutes = require('./dashboardRoutes');
const adminUserRoutes = require('./adminUserRoutes');
const subscriberRoutes = require('./subscriberRoutes');
const publicRoutes = require('./publicRoutes');

const router = express.Router();

// ─── Health check ───────────────────────────────────────────────────────────
router.get('/health', (req, res) => res.json({ success: true, message: 'API is healthy' }));

// ─── Auth ───────────────────────────────────────────────────────────────────
router.use('/auth', authRoutes);

// ─── Public (no-auth) endpoints for the live site ──────────────────────────
router.use('/public', publicRoutes);

// ─── Articles ───────────────────────────────────────────────────────────────
router.use('/admin/articles', articleRoutes);

// ─── Categories ─────────────────────────────────────────────────────────────
router.use('/admin/categories', categoryRoutes);

// ─── Authors ─────────────────────────────────────────────────────────────────
router.use('/admin/authors', authorRoutes);

// ─── Media ─────────────────────────────────────────────────────────────────
router.use('/admin/media', mediaRoutes);

// ─── Slides ────────────────────────────────────────────────────────────────
router.use('/admin/slides', slideRoutes);

// ─── Static Pages ────────────────────────────────────────────────────────────
router.use('/admin/pages', staticPageRoutes);

// ─── Homepage ────────────────────────────────────────────────────────────────
router.use('/admin/homepage', homepageRoutes);

// ─── Header / Footer builders ────────────────────────────────────────────────
router.use('/admin/header', headerConfigRoutes);
router.use('/admin/footer', footerConfigRoutes);

// ─── Article / Category / Author page builders ──────────────────────────────
router.use('/admin/page-builder', pageBuilderConfigRoutes);

// ─── Dashboard stats & activity feed ─────────────────────────────────────────
router.use('/admin/dashboard', dashboardRoutes);

// ─── Admin Users & Roles ──────────────────────────────────────────────────
router.use('/admin/users', adminUserRoutes);

// ─── Subscribers ────────────────────────────────────────────────────────────
router.use('/admin/subscribers', subscriberRoutes);

module.exports = router;