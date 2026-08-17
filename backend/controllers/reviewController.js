const Review = require('../models/Review');
const Product = require('../models/Product');

exports.getReviews = async (req, res, next) => {
  try {
    const { productId } = req.query;
    const filters = {};
    if (productId) filters.product = productId;
    const reviews = await Review.find(filters).populate('user', 'name avatar');
    res.json(reviews);
  } catch (error) {
    next(error);
  }
};

exports.createReview = async (req, res, next) => {
  try {
    const { product, rating, comment, images } = req.body;
    const review = await Review.create({ user: req.user.id, product, rating, comment, images });
    const productItem = await Product.findById(product);
    if (productItem) {
      const reviews = await Review.find({ product });
      productItem.rating = reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length;
      productItem.reviewsCount = reviews.length;
      await productItem.save();
    }
    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
};

exports.updateReview = async (req, res, next) => {
  try {
    const review = await Review.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, req.body, { new: true });
    if (!review) return res.status(404).json({ message: 'Review not found' });
    res.json(review);
  } catch (error) {
    next(error);
  }
};

exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!review) return res.status(404).json({ message: 'Review not found' });
    res.json({ message: 'Review deleted' });
  } catch (error) {
    next(error);
  }
};
