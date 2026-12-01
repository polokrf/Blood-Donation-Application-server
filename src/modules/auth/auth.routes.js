const express = require('express');
const { verifyToken } = require('../../middlewares/auth');
const authController = require('./auth.controller');

const router = express.Router();

// Get the stored role for a signed-in user (used by the client on login).
router.get('/users/:email/role', verifyToken, authController.getRole);

module.exports = router;
