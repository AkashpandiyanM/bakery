const mongoose = require('mongoose');

const loginActivitySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  status: { type: String, enum: ['Success', 'Failed'], default: 'Success' },
  ipAddress: { type: String, default: '127.0.0.1' },
  deviceInfo: { type: String, default: 'Unknown Device' },
  loginAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('LoginActivity', loginActivitySchema);
