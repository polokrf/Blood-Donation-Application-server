const express = require('express');
const dashboardController = require('./dashboard.controller');

const router = express.Router();

// Public aggregate statistics used by the dashboard welcome pages
router.get('/dashboard-stats', dashboardController.getDashboardStats);

module.exports = router;
