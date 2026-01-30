const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/analyticsController');
const { protect, manager } = require('../middleware/authMiddleware');

router.route('/').get(protect, manager, getDashboardStats);

module.exports = router;
