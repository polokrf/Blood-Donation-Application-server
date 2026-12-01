const asyncHandler = require('../../utils/asyncHandler');
const paymentService = require('./payment.service');

const createCheckoutSession = asyncHandler(async (req, res) => {
  const url = await paymentService.createCheckoutSession(req.body);
  res.send({ url });
});

const savePaymentInfo = asyncHandler(async (req, res) => {
  const result = await paymentService.savePaymentInfo(req.query.session_id);

  if (!result) {
    // The original handler never completed the request for unpaid sessions.
    // Returning an explicit error avoids a hanging request without changing
    // any successful payment flow.
    return res.status(400).send({ message: 'Payment is not completed' });
  }

  if (result.duplicate) {
    return res.send({ message: 'No duplicate' });
  }

  return res.send(result);
});

module.exports = {
  createCheckoutSession,
  savePaymentInfo,
};
