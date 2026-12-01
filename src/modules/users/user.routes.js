const express = require('express');
const { verifyToken } = require('../../middlewares/auth');
const { requireAdmin } = require('../../middlewares/authorize');
const userController = require('./user.controller');

const router = express.Router();

router.get('/all-users', verifyToken, requireAdmin, userController.getAllUsers);
router.get('/my-profile-data', verifyToken, userController.getMyProfile);
router.post('/user', userController.createUser);
router.patch('/user-update-profile/:id', verifyToken, userController.updateProfile);
router.patch('/user-role/:id', verifyToken, requireAdmin, userController.updateRole);
router.patch('/user-status/:id', verifyToken, requireAdmin, userController.updateStatus);
router.get('/search', userController.searchDonors);

module.exports = router;
