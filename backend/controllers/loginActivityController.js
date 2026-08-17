const LoginActivity = require('../models/LoginActivity');

exports.getAdminLoginActivities = async (req, res, next) => {
  try {
    const { search, period } = req.query;
    let query = {};

    // 1. Search filter
    if (search && search.trim()) {
      const q = search.trim();
      query.$or = [
        { userName: { $regex: q, $options: 'i' } },
        { userEmail: { $regex: q, $options: 'i' } },
        { deviceInfo: { $regex: q, $options: 'i' } },
        { ipAddress: { $regex: q, $options: 'i' } },
      ];
    }

    // 2. Date period filter
    if (period && period !== 'all') {
      const now = new Date();
      let startDate = new Date();

      if (period === 'today') {
        startDate.setHours(0, 0, 0, 0);
        query.loginAt = { $gte: startDate };
      } else if (period === 'yesterday') {
        const startYesterday = new Date(now);
        startYesterday.setDate(now.getDate() - 1);
        startYesterday.setHours(0, 0, 0, 0);

        const endYesterday = new Date(now);
        endYesterday.setDate(now.getDate() - 1);
        endYesterday.setHours(23, 59, 59, 999);

        query.loginAt = { $gte: startYesterday, $lte: endYesterday };
      } else if (period === 'last7days') {
        startDate.setDate(now.getDate() - 7);
        query.loginAt = { $gte: startDate };
      } else if (period === 'last30days') {
        startDate.setDate(now.getDate() - 30);
        query.loginAt = { $gte: startDate };
      }
    }

    // Fetch activities sorted newest first
    const activities = await LoginActivity.find(query).sort({ loginAt: -1 });

    // Aggregate user total login counts
    const userStatsAggregation = await LoginActivity.aggregate([
      {
        $group: {
          _id: '$userEmail',
          name: { $first: '$userName' },
          email: { $first: '$userEmail' },
          totalLogins: { $sum: 1 },
          lastLogin: { $max: '$loginAt' },
        },
      },
      { $sort: { totalLogins: -1 } },
    ]);

    res.json({
      activities,
      totalCount: activities.length,
      userSummaries: userStatsAggregation,
    });
  } catch (error) {
    next(error);
  }
};
