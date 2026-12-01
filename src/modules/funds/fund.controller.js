const asyncHandler = require('../../utils/asyncHandler');
const fundService = require('./fund.service');

const getFunds = asyncHandler(async (req, res) => {
  const { sort = 'amount_total', order, limit, skip } = req.query;
  const data = await fundService.getFunds({ sort, order, limit, skip });
  res.send(data);
});

module.exports = {
  getFunds,
};
