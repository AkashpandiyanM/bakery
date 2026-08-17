const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const dns = require('dns');

try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {}

dotenv.config({ path: path.join(__dirname, '.env') });
const connectDB = require('./config/db');

const User = require('./models/User');
const Order = require('./models/Order');
const Product = require('./models/Product');

async function seedOrders() {
  try {
    await connectDB();
    console.log('Connected to DB');

    const users = await User.find({});
    console.log(`Found ${users.length} users in database.`);

    const products = await Product.find({});
    const prodList = products.length > 0 ? products : [
      { name: 'Chocolate Truffle Cake', price: 649, images: [{ url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80' }] },
      { name: 'Assorted Cupcake Box', price: 399, images: [{ url: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=80' }] },
      { name: 'Strawberry Dream Cake', price: 699, images: [{ url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80' }] },
    ];

    for (const u of users) {
      const existingOrders = await Order.find({ user: u._id });
      if (existingOrders.length === 0) {
        console.log(`Seeding sample orders for user: ${u.name} (${u.email})...`);

        const order1 = await Order.create({
          user: u._id,
          orderItems: [
            {
              product: prodList[0]._id || null,
              name: prodList[0].name || 'Chocolate Truffle Cake',
              price: prodList[0].price || 649,
              quantity: 1,
              image: prodList[0].images?.[0]?.url || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
            },
            {
              product: prodList[1]._id || null,
              name: prodList[1].name || 'Assorted Cupcake Box',
              price: prodList[1].price || 399,
              quantity: 2,
              image: prodList[1].images?.[0]?.url || 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=80',
            },
          ],
          shippingAddress: {
            label: 'Home',
            street: '12 Bakery Lane, Anna Nagar',
            city: 'Chennai',
            state: 'Tamil Nadu',
            zip: '600040',
            country: 'India',
            phone: u.phone || '9876543210',
          },
          paymentMethod: 'cod',
          isPaid: true,
          paidAt: new Date(),
          isDelivered: true,
          deliveredAt: new Date(),
          status: 'delivered',
          itemsPrice: 1447,
          shippingPrice: 0,
          totalPrice: 1447,
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        });

        const order2 = await Order.create({
          user: u._id,
          orderItems: [
            {
              product: prodList[2]?._id || prodList[0]._id || null,
              name: prodList[2]?.name || 'Strawberry Dream Cake',
              price: prodList[2]?.price || 699,
              quantity: 1,
              image: prodList[2]?.images?.[0]?.url || prodList[0]?.images?.[0]?.url,
            },
          ],
          shippingAddress: {
            label: 'Office',
            street: '45 Tech Park, OMR',
            city: 'Chennai',
            state: 'Tamil Nadu',
            zip: '600096',
            country: 'India',
            phone: u.phone || '9876543210',
          },
          paymentMethod: 'cod',
          isPaid: false,
          status: 'processing',
          itemsPrice: 699,
          shippingPrice: 0,
          totalPrice: 699,
          createdAt: new Date(),
        });

        u.orders = [order1._id, order2._id];
        await u.save();
        console.log(`Successfully added 2 sample orders for ${u.name}!`);
      } else {
        console.log(`User ${u.name} already has ${existingOrders.length} orders.`);
      }
    }

    console.log('ALL SAMPLE ORDERS SEEDED SUCCESSFULLY!');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding orders:', err);
    process.exit(1);
  }
}

seedOrders();
