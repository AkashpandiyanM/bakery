const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const orderRoutes = require('./routes/orderRoutes');
const couponRoutes = require('./routes/couponRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const userRoutes = require('./routes/userRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const blogRoutes = require('./routes/blogRoutes');
const bannerRoutes = require('./routes/bannerRoutes');
const notificationRoutes = require('./routes/notificationRoutes');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

connectDB().then(async () => {
  // Auto-seed admin user if no users exist (handles in-memory MongoDB resets)
  try {
    const User = require('./models/User');
    const Category = require('./models/Category');
    const Product = require('./models/Product');
    const bcrypt = require('bcryptjs');
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      const adminPassword = await bcrypt.hash('admin123', 12);
      await User.create({ name: 'Admin', email: 'admin@akashsweets.com', password: adminPassword, phone: '9999999999', role: 'admin' });
      // Seed categories & products
      const cats = await Category.insertMany([
        { name: 'Birthday Cakes', slug: 'birthday-cakes', description: 'Birthday cakes' },
        { name: 'Wedding Cakes', slug: 'wedding-cakes', description: 'Wedding cakes' },
        { name: 'Chocolate Cakes', slug: 'chocolate-cakes', description: 'Chocolate cakes' },
        { name: 'Cupcakes', slug: 'cupcakes', description: 'Cupcakes' },
        { name: 'Pizzas', slug: 'pizzas', description: 'Gourmet pizzas' },
      ]);
      const catMap = cats.reduce((m, c) => ({ ...m, [c.name]: c._id }), {});
      await Product.insertMany([
        { name: 'Chocolate Truffle Cake', slug: 'chocolate-truffle-cake', description: 'Rich chocolate ganache cake', price: 799, salePrice: 649, category: catMap['Chocolate Cakes'], images: [{ url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80' }], stock: 20, isFeatured: true, isBestSeller: true },
        { name: 'Strawberry Dream Cake', slug: 'strawberry-dream-cake', description: 'Fresh strawberry with whipped cream', price: 699, category: catMap['Birthday Cakes'], images: [{ url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80' }], stock: 15, isFeatured: true },
        { name: 'Assorted Cupcake Box', slug: 'assorted-cupcake-box', description: '6 freshly baked cupcakes', price: 449, salePrice: 399, category: catMap['Cupcakes'], images: [{ url: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=80' }], stock: 30, isBestSeller: true },
        { name: 'Margherita Gourmet Pizza', slug: 'margherita-gourmet-pizza', description: 'Wood-fired margherita with mozzarella', price: 349, salePrice: 299, category: catMap['Pizzas'], images: [{ url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80' }], stock: 25, isFeatured: true },
      ]);
      console.log('🌱 Auto-seeded admin user (admin@akashsweets.com / admin123) and sample products');
    }
  } catch (seedErr) {
    console.warn('Auto-seed warning:', seedErr.message);
  }
});

app.use(helmet());

const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'https://bakery-mu-nine.vercel.app',
  ...(process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : [])
].map((url) => url.trim().replace(/\/$/, ''));

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ''))) {
        callback(null, true);
      } else {
        callback(null, true);
      }
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));
app.use(morgan('tiny'));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 120, standardHeaders: true, legacyHeaders: false });
app.use(limiter);

const loginActivityRoutes = require('./routes/loginActivityRoutes');

app.get('/', (req, res) => res.json({ message: 'Sweet Oven Bakery API is running' }));
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/banners', bannerRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/login-activity', loginActivityRoutes);

app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
});

app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({ message: err.message, stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack });
});

app.listen(PORT, () => console.log(`Sweet Oven Bakery backend running on port ${PORT}`));

