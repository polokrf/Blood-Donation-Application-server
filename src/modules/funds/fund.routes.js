const express = require('express');
const { verifyToken } = require('../../middlewares/auth');
const fundController = require('./fund.controller');

const router = express.Router();

router.get('/fund-user', verifyToken, fundController.getFunds);

module.exports = router;
