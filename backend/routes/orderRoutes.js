const express = require('express');
const orderController = require('../controllers/orderController');
const { protect, restrictTo } = require('../middleware/auth');
const router = express.Router();

// User routes — all require login
router.get('/', protect, orderController.getOrders);
router.get('/my-orders', protect, orderController.getOrders);
router.post('/', protect, orderController.createOrder);
router.get('/:id', protect, orderController.getOrderById);
router.put('/:id/cancel', protect, orderController.cancelOrder);

// Admin routes
router.get('/admin/all', protect, restrictTo('admin'), orderController.getAllOrders);
router.put('/admin/:id/status', protect, restrictTo('admin'), orderController.updateOrderStatus);

module.exports = router;
