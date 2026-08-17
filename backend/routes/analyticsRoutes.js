const express = require('express');
const analyticsController = require('../controllers/analyticsController');
const { protect, restrictTo } = require('../middleware/auth');
const router = express.Router();

router.get('/summary', protect, restrictTo('admin'), analyticsController.getSummary);
router.get('/sales', protect, restrictTo('admin'), analyticsController.getSalesReport);

module.exports = router;
