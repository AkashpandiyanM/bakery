const Notification = require('../models/Notification');

exports.getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (error) {
    next(error);
  }
};

exports.getAdminNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({
      $or: [{ targetRole: 'admin' }, { targetRole: 'all' }],
    }).sort({ createdAt: -1 });

    const unreadCount = notifications.filter((n) => !n.read).length;
    res.json({ notifications, unreadCount });
  } catch (error) {
    next(error);
  }
};

exports.createNotification = async (req, res, next) => {
  try {
    const notification = await Notification.create({ user: req.user.id, ...req.body });
    res.status(201).json(notification);
  } catch (error) {
    next(error);
  }
};

exports.markAsRead = async (req, res, next) => {
  try {
    const query = req.user.role === 'admin'
      ? { _id: req.params.id }
      : { _id: req.params.id, user: req.user.id };

    const notification = await Notification.findOneAndUpdate(query, { read: true }, { new: true });
    if (!notification) return res.status(404).json({ message: 'Notification not found' });
    res.json(notification);
  } catch (error) {
    next(error);
  }
};

exports.markAllAdminAsRead = async (req, res, next) => {
  try {
    await Notification.updateMany(
      { $or: [{ targetRole: 'admin' }, { targetRole: 'all' }], read: false },
      { $set: { read: true } }
    );
    res.json({ message: 'All admin notifications marked as read' });
  } catch (error) {
    next(error);
  }
};
