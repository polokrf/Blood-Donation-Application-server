const asyncHandler = require('../../utils/asyncHandler');
const userService = require('./user.service');

const getAllUsers = asyncHandler(async (req, res) => {
  const { status, limit, skip } = req.query;
  const data = await userService.getUsers({ status, limit, skip });
  res.send(data);
});

const getMyProfile = asyncHandler(async (req, res) => {
  const email = req.query.email;

  if (email && !req.token_email) {
    return res.status(403).send({ message: ' forbiden access' });
  }

  const result = await userService.getProfile(email);
  return res.send(result);
});

const createUser = asyncHandler(async (req, res) => {
  const { duplicate, result } = await userService.createUser(req.body);

  if (duplicate) {
    return res.send({ message: 'user alredy create' });
  }

  return res.send(result);
});

const updateProfile = asyncHandler(async (req, res) => {
  const result = await userService.updateProfile(req.params.id, req.body);
  res.send(result);
});

const updateRole = asyncHandler(async (req, res) => {
  const result = await userService.updateRole(req.params.id, req.body.role);
  res.send(result);
});

const updateStatus = asyncHandler(async (req, res) => {
  const result = await userService.updateStatus(req.params.id, req.body.status);
  res.send(result);
});

const searchDonors = asyncHandler(async (req, res) => {
  const result = await userService.searchDonors(req.query);
  res.send(result);
});

module.exports = {
  getAllUsers,
  getMyProfile,
  createUser,
  updateProfile,
  updateRole,
  updateStatus,
  searchDonors,
};
