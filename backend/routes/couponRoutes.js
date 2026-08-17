const express = require('express');
const couponController = require('../controllers/couponController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.get('/', couponController.getCoupons);
router.post('/', protect, couponController.createCoupon);
router.put('/:id', protect, couponController.updateCoupon);
router.delete('/:id', protect, couponController.deleteCoupon);

module.exports = router;
