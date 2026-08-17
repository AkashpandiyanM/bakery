const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Product');

exports.getSummary = async (req, res, next) => {
  try {
    const orders = await Order.find();
    const users = await User.countDocuments();
    const products = await Product.countDocuments();
    const revenue = orders.reduce((total, order) => total + order.totalPrice, 0);
    res.json({ orders: orders.length, users, products, revenue });
  } catch (error) {
    next(error);
  }
};

exports.getSalesReport = async (req, res, next) => {
  try {
    const sales = await Order.aggregate([
      { $match: { isPaid: true } },
      { $group: { _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } }, total: { $sum: '$totalPrice' }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);
    res.json(sales);
  } catch (error) {
    next(error);
  }
};
