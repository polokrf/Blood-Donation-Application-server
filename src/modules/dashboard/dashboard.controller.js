const asyncHandler = require('../../utils/asyncHandler');
const dashboardService = require('./dashboard.service');

const getDashboardStats = asyncHandler(async (req, res) => {
  const data = await dashboardService.getDashboardStats();
  res.send(data);
});

module.exports = { getDashboardStats };
