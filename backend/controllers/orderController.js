const Order = require('../models/Order');
const User = require('../models/User');
const sendEmail = require('../utils/emailService');

/* ── Helpers ── */
const formatOrderSummary = (order, customerName) => {
  const items = order.orderItems
    .map(
      (i) =>
        `  • ${i.name} x${i.quantity} — ₹${i.price * i.quantity}` +
        (i.size ? ` [Weight/Size: ${i.size}]` : '') +
        (i.customization ? `\n    Personalization: ${i.customization}` : '')
    )
    .join('\n');
  return (
    `Hello ${customerName || 'Valued Customer'},\n\n` +
    `Thank you for ordering with Akash Sweets! Your order has been placed successfully. 🎂\n\n` +
    `Order Details:\n` +
    `Order ID: #${order._id.toString().slice(-6).toUpperCase()}\n\n` +
    `Items Ordered:\n${items}\n\n` +
    `Total Amount: ₹${order.totalPrice}\n` +
    `Payment Method: ${order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}\n\n` +
    `We are preparing your fresh treats and will deliver them soon!\n\n` +
    `Warm Regards,\n` +
    `Akash Sweets Team`
  );
};

/* ── User: Get my orders ── */
exports.getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id || req.user.id })
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

/* ── User: Get single order ── */
exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user.id }).populate(
      'orderItems.product',
      'name images'
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (error) {
    next(error);
  }
};

const Notification = require('../models/Notification');

/* ── User: Create order ── */
exports.createOrder = async (req, res, next) => {
  try {
    const {
      orderItems,
      shippingAddress,
      paymentMethod = 'cod',
      deliveryDate,
      deliveryTime,
      specialInstructions,
      birthdayPersonName,
      birthdayAge,
      birthdayDate,
      customCakeMessage,
      discountPrice = 0,
      customizationCharges = 0,
    } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items provided' });
    }

    const itemsPrice = orderItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
    const shippingPrice = itemsPrice >= 500 ? 0 : 50; // Free shipping over ₹500
    const calculatedTotal = itemsPrice + shippingPrice + Number(customizationCharges) - Number(discountPrice);
    const totalPrice = Math.max(0, calculatedTotal);

    const cleanItems = orderItems.map((item) => ({
      product: item.product || item._id,
      name: item.name || 'Artisan Bakery Item',
      price: item.price || item.salePrice || 0,
      quantity: item.quantity || 1,
      image: item.image || item.images?.[0]?.url || '',
      size: item.size || item.weight || item.cakeSize || '',
      flavor: item.flavor || item.variant || item.cakeFlavor || '',
      category: item.category || '',
      customization: item.customization || '',
      birthdayPersonName: item.birthdayPersonName || birthdayPersonName || '',
      birthdayAge: item.birthdayAge || birthdayAge || '',
      birthdayDate: item.birthdayDate || birthdayDate || '',
      deliveryDate: item.deliveryDate || deliveryDate || '',
      deliveryTime: item.deliveryTime || deliveryTime || '',
      customCakeMessage: item.customCakeMessage || customCakeMessage || '',
      cakeFlavor: item.cakeFlavor || item.flavor || '',
      cakeSize: item.cakeSize || item.size || '',
      cakeTheme: item.cakeTheme || '',
      additionalInstructions: item.additionalInstructions || specialInstructions || '',
    }));

    const topBdayPerson = birthdayPersonName || cleanItems.find((i) => i.birthdayPersonName)?.birthdayPersonName || '';
    const topBdayAge = birthdayAge || cleanItems.find((i) => i.birthdayAge)?.birthdayAge || '';
    const topBdayDate = birthdayDate || cleanItems.find((i) => i.birthdayDate)?.birthdayDate || '';
    const topCustomMsg = customCakeMessage || cleanItems.find((i) => i.customCakeMessage)?.customCakeMessage || '';
    const topDeliveryDate = deliveryDate || cleanItems.find((i) => i.deliveryDate)?.deliveryDate || '';
    const topDeliveryTime = deliveryTime || cleanItems.find((i) => i.deliveryTime)?.deliveryTime || '';

    const order = await Order.create({
      user: req.user._id || req.user.id,
      orderItems: cleanItems,
      shippingAddress,
      paymentMethod,
      birthdayPersonName: topBdayPerson,
      birthdayAge: topBdayAge,
      birthdayDate: topBdayDate,
      customCakeMessage: topCustomMsg,
      deliveryDate: topDeliveryDate,
      deliveryTime: topDeliveryTime,
      specialInstructions: specialInstructions || '',
      itemsPrice,
      shippingPrice,
      discountPrice,
      customizationCharges,
      totalPrice,
      status: 'PENDING',
    });

    const customer = await User.findById(req.user.id);
    const orderIdStr = order._id.toString().slice(-6).toUpperCase();

    // 1. Create Admin Notification in DB
    try {
      const customerName = shippingAddress?.name || customer?.name || 'Customer';
      await Notification.create({
        targetRole: 'admin',
        title: '🛒 New Order Received',
        message: `New order #ORD${orderIdStr} received from ${customerName}.`,
        type: 'new_order',
        read: false,
        data: {
          orderId: order._id,
          customerName,
          customerEmail: customer?.email,
          customerPhone: shippingAddress?.phone || customer?.phone,
          totalPrice: order.totalPrice,
        },
      });
    } catch (notifErr) {
      console.error('Failed to create order notification:', notifErr.message);
    }

    // 2. Send Email Notification to Customer (Non-blocking)
    if (customer && customer.email) {
      const customerMsg = formatOrderSummary(order, customer.name);
      sendEmail({
        to: customer.email,
        subject: `🍰 Akash Sweets — Order Confirmed #ORD${orderIdStr}`,
        text: customerMsg,
      }).catch((err) => console.error('Customer email notification error:', err.message));
    }

    // 3. Send Email Notification to Admin (Non-blocking)
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@akashsweets.com';
    const itemsList = order.orderItems.map((i) => `${i.name} (x${i.quantity})`).join(', ');
    const adminMsg =
      `🛒 New Order Received!\n\n` +
      `Order ID: #ORD${orderIdStr}\n` +
      `Customer: ${customer?.name || 'Unknown'} (${customer?.email || 'No email'}, ${customer?.phone || 'No phone'})\n` +
      `Items: ${itemsList}\n` +
      `Total: ₹${order.totalPrice}\n` +
      `Delivery Date: ${deliveryDate || 'Standard'}\n` +
      `Payment: ${paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod}\n\n` +
      `Delivery Address:\n` +
      `${shippingAddress?.street || ''}, ${shippingAddress?.city || ''}, ${shippingAddress?.zip || ''}`;

    sendEmail({
      to: adminEmail,
      subject: `🔔 NEW ORDER #ORD${orderIdStr} — ₹${order.totalPrice}`,
      text: adminMsg,
    }).catch((err) => console.error('Admin email notification error:', err.message));

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

/* ── User: Cancel order ── */
exports.cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user.id });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (['delivered', 'cancelled'].includes(order.status)) {
      return res.status(400).json({ message: `Cannot cancel a ${order.status} order` });
    }
    order.status = 'cancelled';
    await order.save();
    res.json({ message: 'Order cancelled', order });
  } catch (error) {
    next(error);
  }
};

/* ── Admin: Get all orders ── */
exports.getAllOrders = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filters = status ? { status } : {};
    const orders = await Order.find(filters)
      .sort({ createdAt: -1 })
      .populate('user', 'name email phone');
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

/* ── Admin: Update order status ── */
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = [
      'pending',
      'confirmed',
      'preparing',
      'ready',
      'out_for_delivery',
      'delivered',
      'cancelled',
      'returned',
    ];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const order = await Order.findById(req.params.id).populate('user', 'name email phone');
    if (!order) return res.status(404).json({ message: 'Order not found' });

    order.status = status;
    if (status === 'delivered') {
      order.isDelivered = true;
      order.deliveredAt = Date.now();
    }
    await order.save();

    // Notify customer via Email on status update
    if (order.user && order.user.email) {
      const statusTitle = status.replace(/_/g, ' ').toUpperCase();
      const msg =
        `Hello ${order.user.name || 'Valued Customer'},\n\n` +
        `Your order #ORD${order._id.toString().slice(-6).toUpperCase()} at Akash Sweets status has been updated to: ${statusTitle}!\n\n` +
        (status === 'delivered'
          ? `Thank you for choosing Akash Sweets! We hope you enjoy your delicious treats. 🍰`
          : `We are processing your order.`) +
        `\n\nWarm Regards,\nAkash Sweets Team`;

      await sendEmail({
        to: order.user.email,
        subject: `🍰 Order #ORD${order._id.toString().slice(-6).toUpperCase()} Status Update: ${statusTitle}`,
        text: msg,
      });
    }

    res.json(order);
  } catch (error) {
    next(error);
  }
};
