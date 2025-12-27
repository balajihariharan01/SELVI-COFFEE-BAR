const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getSalesReport,
  getHourlySales
} = require('../controllers/dashboardController');
const { protect } = require('../middleware/auth');

router.get('/stats', protect, getDashboardStats);
router.get('/report', protect, getSalesReport);
router.get('/hourly', protect, getHourlySales);

module.exports = router;
