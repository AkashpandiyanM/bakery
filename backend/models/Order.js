const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.Mixed, ref: 'Product' },
  name: String,
  price: Number,
  quantity: { type: Number, default: 1 },
  image: String,
  size: String,
  flavor: String,
  category: String,
  customization: String,
  birthdayPersonName: String,
  birthdayAge: String,
  birthdayDate: String,
  deliveryDate: String,
  deliveryTime: String,
  customCakeMessage: String,
  cakeFlavor: String,
  cakeSize: String,
  cakeTheme: String,
  additionalInstructions: String,
});

const addressSchema = new mongoose.Schema({
  label: String,
  street: String,
  city: String,
  state: String,
  zip: String,
  country: String,
  phone: String,
  name: String,
  email: String,
});

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  orderItems: [orderItemSchema],
  shippingAddress: addressSchema,
  paymentMethod: { type: String, enum: ['stripe', 'razorpay', 'cod', 'online'], default: 'cod' },
  paymentResult: {
    id: String,
    status: String,
    update_time: String,
    email_address: String,
  },
  birthdayPersonName: { type: String },
  birthdayAge: { type: String },
  birthdayDate: { type: String },
  customCakeMessage: { type: String },
  deliveryDate: { type: String },
  deliveryTime: { type: String },
  specialInstructions: { type: String, default: '' },
  itemsPrice: { type: Number, default: 0 },
  taxPrice: { type: Number, default: 0 },
  shippingPrice: { type: Number, default: 0 },
  discountPrice: { type: Number, default: 0 },
  customizationCharges: { type: Number, default: 0 },
  totalPrice: { type: Number, default: 0 },
  isPaid: { type: Boolean, default: false },
  paidAt: Date,
  isDelivered: { type: Boolean, default: false },
  deliveredAt: Date,
  status: {
    type: String,
    enum: [
      'pending', 'confirmed', 'preparing', 'processing', 'ready',
      'out_for_delivery', 'delivered', 'cancelled', 'returned',
      'PENDING', 'CONFIRMED', 'PROCESSING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'
    ],
    default: 'PENDING',
  },
  coupon: { type: mongoose.Schema.Types.ObjectId, ref: 'Coupon' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Order', orderSchema);
