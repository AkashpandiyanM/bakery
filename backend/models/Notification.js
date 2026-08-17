const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  targetRole: { type: String, enum: ['admin', 'user', 'all'], default: 'user' },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, default: 'user_registration' },
  read: { type: Boolean, default: false },
  data: mongoose.Schema.Types.Mixed,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Notification', notificationSchema);
