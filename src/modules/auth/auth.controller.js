const asyncHandler = require('../../utils/asyncHandler');
const authService = require('./auth.service');

const getRole = asyncHandler(async (req, res) => {
  const role = await authService.getUserRole(req.params.email);
  res.send({ role });
});

module.exports = { getRole };
