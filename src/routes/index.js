const express = require('express');

const router = express.Router();

router.use(require('../modules/auth/auth.routes'));
router.use(require('../modules/users/user.routes'));
router.use(require('../modules/donations/donation.routes'));
router.use(require('../modules/payments/payment.routes'));
router.use(require('../modules/funds/fund.routes'));
router.use(require('../modules/feedback/feedback.routes'));
router.use(require('../modules/ai/ai.routes'));
router.use(require('../modules/dashboard/dashboard.routes'));

module.exports = router;
