const express = require('express');
const { verifyToken } = require('../../middlewares/auth');
const paymentController = require('./payment.controller');

const router = express.Router();

router.post(
  '/create-checkout-session',
  verifyToken,
  paymentController.createCheckoutSession
);
router.post('/paymentInfo', verifyToken, paymentController.savePaymentInfo);

module.exports = router;
