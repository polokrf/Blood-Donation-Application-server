const express = require('express');
const { verifyToken } = require('../../middlewares/auth');
const { requireAdminOrVolunteer } = require('../../middlewares/authorize');
const donationController = require('./donation.controller');

const router = express.Router();

router.get(
  '/all-blood-donation-request',
  verifyToken,
  requireAdminOrVolunteer,
  donationController.getAllDonationRequests
);
router.get(
  '/my-donation-request',
  verifyToken,
  donationController.getMyDonationRequests
);
router.get('/recent-donation', verifyToken, donationController.getRecentDonations);
router.get('/one-donationInfo/:id', donationController.getOneDonation);
router.get('/pending-donation', donationController.getPendingDonations);
router.post('/blood-donation', verifyToken, donationController.createDonation);
router.patch('/update-data/:id', verifyToken, donationController.updateDonation);
router.patch(
  '/update-status/:id',
  verifyToken,
  donationController.updateDonationStatus
);
router.patch(
  '/only-status-update/:id',
  verifyToken,
  donationController.updateOnlyStatus
);
router.delete('/delete-donation/:id', verifyToken, donationController.deleteDonation);

module.exports = router;
