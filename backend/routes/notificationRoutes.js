const express = require('express');
const notificationController = require('../controllers/notificationController');
const { protect, restrictTo } = require('../middleware/auth');
const router = express.Router();

router.get('/', protect, notificationController.getNotifications);
router.get('/admin', protect, restrictTo('admin'), notificationController.getAdminNotifications);
router.put('/admin/read-all', protect, restrictTo('admin'), notificationController.markAllAdminAsRead);
router.post('/', protect, notificationController.createNotification);
router.put('/:id/read', protect, notificationController.markAsRead);

module.exports = router;
