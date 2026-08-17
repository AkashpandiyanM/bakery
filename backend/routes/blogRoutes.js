const express = require('express');
const blogController = require('../controllers/blogController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.get('/', blogController.getBlogs);
router.get('/:id', blogController.getBlogById);
router.post('/', protect, blogController.createBlog);
router.put('/:id', protect, blogController.updateBlog);
router.delete('/:id', protect, blogController.deleteBlog);

module.exports = router;
