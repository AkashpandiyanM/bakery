const express = require('express');
const loginActivityController = require('../controllers/loginActivityController');
const { protect, restrictTo } = require('../middleware/auth');
const router = express.Router();

router.get('/admin', protect, restrictTo('admin'), loginActivityController.getAdminLoginActivities);

module.exports = router;
