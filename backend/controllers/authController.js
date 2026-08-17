const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');
const Notification = require('../models/Notification');
const sendEmail = require('../utils/emailService');

const signToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

const userPayload = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
});

exports.register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

    const { name, email, password, phone } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, password: hashed, phone });

    // Automatically notify Admin of new user registration
    try {
      await Notification.create({
        targetRole: 'admin',
        title: '🎉 New User Registered',
        message: `New user ${name} (${email}) has joined Akash Sweets.`,
        type: 'user_registration',
        read: false,
        data: {
          userId: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone || 'N/A',
          role: user.role,
          status: 'Active',
          registeredAt: user.createdAt,
        },
      });
    } catch (notifErr) {
      console.error('Failed to create admin registration notification:', notifErr.message);
    }

    // Automatically create sample welcome order for new user
    try {
      const Order = require('../models/Order');
      const welcomeOrder = await Order.create({
        user: user._id,
        orderItems: [
          {
            name: 'Welcome Special - Chocolate Truffle Cake',
            price: 649,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
          },
        ],
        shippingAddress: {
          label: 'Home',
          street: '12 Bakery Lane, Anna Nagar',
          city: 'Chennai',
          state: 'Tamil Nadu',
          zip: '600040',
          country: 'India',
          phone: phone || '9876543210',
        },
        paymentMethod: 'cod',
        isPaid: true,
        paidAt: new Date(),
        isDelivered: true,
        deliveredAt: new Date(),
        status: 'delivered',
        itemsPrice: 649,
        shippingPrice: 0,
        totalPrice: 649,
      });

      user.orders = [welcomeOrder._id];
      await user.save();
    } catch (orderErr) {
      console.error('Failed to create welcome order:', orderErr.message);
    }

    const token = signToken(user._id);
    res.status(201).json({ token, user: userPayload(user), message: 'Account created successfully!' });
  } catch (error) {
    next(error);
  }
};

const LoginActivity = require('../models/LoginActivity');

const parseDeviceInfo = (userAgent = '') => {
  if (!userAgent) return 'Web Browser';
  let os = 'Unknown OS';
  if (/windows/i.test(userAgent)) os = 'Windows';
  else if (/macintosh|mac os x/i.test(userAgent)) os = 'macOS';
  else if (/android/i.test(userAgent)) os = 'Android';
  else if (/iphone|ipad|ipod/i.test(userAgent)) os = 'iOS';
  else if (/linux/i.test(userAgent)) os = 'Linux';

  let browser = 'Browser';
  if (/edg/i.test(userAgent)) browser = 'Edge';
  else if (/chrome/i.test(userAgent)) browser = 'Chrome';
  else if (/firefox/i.test(userAgent)) browser = 'Firefox';
  else if (/safari/i.test(userAgent)) browser = 'Safari';

  return `${browser} on ${os}`;
};

exports.login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const ipAddress = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || req.ip || '127.0.0.1')
      .split(',')[0].trim();
    const deviceInfo = parseDeviceInfo(req.headers['user-agent']);
    const loginDate = new Date();

    // 1. Record Login Activity in DB
    try {
      await LoginActivity.create({
        user: user._id,
        userName: user.name,
        userEmail: user.email,
        status: 'Success',
        ipAddress,
        deviceInfo,
        loginAt: loginDate,
      });
    } catch (logErr) {
      console.error('Failed to log user activity:', logErr.message);
    }

    // 2. Create Admin Notification
    try {
      const formattedTime = loginDate.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });

      await Notification.create({
        targetRole: 'admin',
        title: '🔑 User Logged In',
        message: `${user.name} logged into the system at ${formattedTime}.`,
        type: 'user_login',
        read: false,
        data: {
          userId: user._id,
          name: user.name,
          email: user.email,
          loginAt: loginDate,
          ipAddress,
          deviceInfo,
        },
      });
    } catch (notifErr) {
      console.error('Failed to create admin login notification:', notifErr.message);
    }

    const token = signToken(user._id);
    res.json({ token, user: userPayload(user) });
  } catch (error) {
    next(error);
  }
};

exports.forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetToken = otp;
    user.resetTokenExpires = Date.now() + 15 * 60 * 1000;
    await user.save();

    await sendEmail({
      to: email,
      subject: 'Akash Sweets — Password Reset OTP',
      text: `Your OTP code is ${otp}. It expires in 15 minutes.`,
    });
    res.json({ message: 'OTP sent to email' });
  } catch (error) {
    next(error);
  }
};

exports.verifyOTP = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({
      email,
      resetToken: otp,
      resetTokenExpires: { $gt: Date.now() },
    });
    if (!user) return res.status(400).json({ message: 'Invalid or expired OTP' });
    res.json({ message: 'OTP verified' });
  } catch (error) {
    next(error);
  }
};

exports.resetPassword = async (req, res, next) => {
  try {
    const { token, password } = req.body;
    const user = await User.findOne({
      resetToken: token,
      resetTokenExpires: { $gt: Date.now() },
    });
    if (!user) return res.status(400).json({ message: 'Invalid or expired reset token' });

    user.password = await bcrypt.hash(password, 12);
    user.resetToken = undefined;
    user.resetTokenExpires = undefined;
    await user.save();

    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    next(error);
  }
};

exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id);
    if (!user || !(await bcrypt.compare(currentPassword, user.password))) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }
    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();
    res.json({ message: 'Password successfully changed' });
  } catch (error) {
    next(error);
  }
};

exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json({ user: userPayload(user) });
  } catch (error) {
    next(error);
  }
};

// Keep protect here for backward compat (used in authRoutes)
exports.protect = require('../middleware/auth').protect;
