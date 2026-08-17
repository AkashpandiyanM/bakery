const express = require('express');
const bannerController = require('../controllers/bannerController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.get('/', bannerController.getBanners);
router.post('/', protect, bannerController.createBanner);
router.put('/:id', protect, bannerController.updateBanner);
router.delete('/:id', protect, bannerController.deleteBanner);

module.exports = router;
