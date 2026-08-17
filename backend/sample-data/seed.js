const dotenv = require('dotenv');
dotenv.config({ path: '../.env' });

const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Blog = require('../models/Blog');
const Banner = require('../models/Banner');

const categories = [
  { name: 'Birthday Cakes', slug: 'birthday-cakes', description: 'Celebration cakes for birthdays' },
  { name: 'Wedding Cakes', slug: 'wedding-cakes', description: 'Elegant wedding tiers' },
  { name: 'Cupcakes', slug: 'cupcakes', description: 'Mini dessert delights' },
  { name: 'Chocolate Cakes', slug: 'chocolate-cakes', description: 'Rich chocolate creations' },
  { name: 'Pizzas', slug: 'pizzas', description: 'Freshly baked gourmet pizzas' },
];

const products = [
  {
    name: 'Chocolate Truffle Cake',
    slug: 'chocolate-truffle-cake',
    description: 'Layered with rich dark chocolate ganache and silky sponge.',
    price: 799,
    salePrice: 649,
    categoryName: 'Chocolate Cakes',
    images: [{ url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80' }],
    ingredients: ['Dark Chocolate', 'Flour', 'Eggs', 'Sugar', 'Cream'],
    stock: 20,
    isFeatured: true,
    isBestSeller: true,
  },
  {
    name: 'Strawberry Dream Cake',
    slug: 'strawberry-dream-cake',
    description: 'Fresh strawberry cake with whipped cream frosting.',
    price: 699,
    categoryName: 'Birthday Cakes',
    images: [{ url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80' }],
    ingredients: ['Flour', 'Sugar', 'Strawberries', 'Cream'],
    stock: 15,
    isFeatured: true,
  },
  {
    name: 'Red Velvet Delight',
    slug: 'red-velvet-delight',
    description: 'Silky red velvet cake with cream cheese frosting.',
    price: 899,
    salePrice: 749,
    categoryName: 'Birthday Cakes',
    images: [{ url: 'https://images.unsplash.com/photo-1542827637-0d4d61b6c8d4?auto=format&fit=crop&w=900&q=80' }],
    ingredients: ['Cocoa', 'Buttermilk', 'Cream Cheese', 'Red Food Colour'],
    stock: 10,
  },
  {
    name: 'Classic Wedding Tier Cake',
    slug: 'classic-wedding-tier-cake',
    description: 'Elegant multi-tiered wedding cake with ivory fondant.',
    price: 2999,
    categoryName: 'Wedding Cakes',
    images: [{ url: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80' }],
    ingredients: ['Vanilla Sponge', 'Fondant', 'Sugar Flowers'],
    stock: 5,
  },
  {
    name: 'Assorted Cupcake Box',
    slug: 'assorted-cupcake-box',
    description: 'A box of 6 freshly baked cupcakes with buttercream swirls.',
    price: 449,
    salePrice: 399,
    categoryName: 'Cupcakes',
    images: [{ url: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=80' }],
    ingredients: ['Flour', 'Butter', 'Sugar', 'Vanilla', 'Buttercream'],
    stock: 30,
    isBestSeller: true,
  },
  {
    name: 'Margherita Gourmet Pizza',
    slug: 'margherita-gourmet-pizza',
    description: 'Wood-fired style margherita with fresh mozzarella and basil.',
    price: 349,
    salePrice: 299,
    categoryName: 'Pizzas',
    images: [{ url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80' }],
    ingredients: ['Tomato Sauce', 'Mozzarella', 'Fresh Basil', 'Olive Oil'],
    stock: 25,
    isFeatured: true,
  },
];

const blogs = [
  {
    title: 'Top 7 Wedding Cake Trends for 2026',
    slug: 'wedding-cake-trends-2026',
    excerpt: 'Elegant designs and unique flavor combinations.',
    content: 'In 2026, minimalist tiers, blush palettes, and edible florals dominate wedding cakes.',
    author: 'Akash Sweets Team',
  },
];

const banners = [
  {
    title: 'Celebrate Every Moment',
    subtitle: 'Freshly baked cakes & pizzas, delivered to your door.',
    image: 'https://images.unsplash.com/photo-1505253213198-5abd0918832e?auto=format&fit=crop&w=900&q=80',
    link: '/products',
  },
];

const seed = async () => {
  await connectDB();

  // Clear existing data
  await User.deleteMany();
  await Category.deleteMany();
  await Product.deleteMany();
  await Blog.deleteMany();
  await Banner.deleteMany();

  // ── Create admin user ──────────────────────────────────────────
  const adminPassword = await bcrypt.hash('admin123', 12);
  await User.create({
    name: 'Admin',
    email: 'admin@akashsweets.com',
    password: adminPassword,
    phone: '9999999999',
    role: 'admin',
  });
  console.log('✅ Admin user created: admin@akashsweets.com / admin123');

  // ── Seed categories ────────────────────────────────────────────
  const createdCategories = await Category.insertMany(categories);
  const categoryMap = createdCategories.reduce(
    (acc, item) => ({ ...acc, [item.name]: item._id }),
    {}
  );
  console.log(`✅ ${createdCategories.length} categories seeded`);

  // ── Seed products ──────────────────────────────────────────────
  await Product.insertMany(
    products.map((p) => ({ ...p, category: categoryMap[p.categoryName] }))
  );
  console.log(`✅ ${products.length} products seeded`);

  // ── Seed blogs & banners ───────────────────────────────────────
  await Blog.insertMany(blogs.map((b) => ({ ...b, category: createdCategories[0]._id })));
  await Banner.insertMany(banners);

  console.log('\n🎉 Seed complete! You can now login as admin.');
  process.exit();
};

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
