const express = require('express');
const userController = require('../controllers/userController');
const { protect, restrictTo } = require('../middleware/auth');
const router = express.Router();

router.get('/me', protect, userController.getProfile);
router.put('/me', protect, userController.updateProfile);
router.put('/me/address', protect, userController.addAddress);
router.delete('/me/address/:id', protect, userController.removeAddress);
router.get('/dashboard', protect, userController.getDashboard);
router.get('/admin/:id', protect, restrictTo('admin'), userController.getUserByIdForAdmin);

module.exports = router;
