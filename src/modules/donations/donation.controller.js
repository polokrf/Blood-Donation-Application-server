const asyncHandler = require('../../utils/asyncHandler');
const donationService = require('./donation.service');

const getAllDonationRequests = asyncHandler(async (req, res) => {
  const { status, limit, skip } = req.query;
  const data = await donationService.getAllDonationRequests({ status, limit, skip });
  res.send(data);
});

const getMyDonationRequests = asyncHandler(async (req, res) => {
  const { email, status, limit, skip } = req.query;

  if (email && !req.token_email) {
    return res.status(403).send({ message: ' forbiden access' });
  }

  const data = await donationService.getMyDonationRequests({
    email,
    status,
    limit,
    skip,
  });

  return res.send(data);
});

const getRecentDonations = asyncHandler(async (req, res) => {
  const email = req.query.email;

  if (email && !req.token_email) {
    return res.status(403).send({ message: ' forbiden access' });
  }

  const result = await donationService.getRecentDonations(email);
  return res.send(result);
});

const getOneDonation = asyncHandler(async (req, res) => {
  const result = await donationService.getOneDonation(req.params.id);
  res.send(result);
});

const getPendingDonations = asyncHandler(async (req, res) => {
  const { status, limit, skip, sort = 'donation_date', order } = req.query;
  const data = await donationService.getPendingDonations({
    status,
    limit,
    skip,
    sort,
    order,
  });

  res.send(data);
});

const createDonation = asyncHandler(async (req, res) => {
  const { blocked, result } = await donationService.createDonation(req.body);

  if (blocked) {
    return res.send({ message: 'you are blocked plz do not try again' });
  }

  return res.send(result);
});

const updateDonation = asyncHandler(async (req, res) => {
  const result = await donationService.updateDonation(req.params.id, req.body);
  res.send(result);
});

const updateDonationStatus = asyncHandler(async (req, res) => {
  const result = await donationService.updateDonationStatus(
    req.params.id,
    req.body
  );
  res.send(result);
});

const updateOnlyStatus = asyncHandler(async (req, res) => {
  const result = await donationService.updateOnlyStatus(
    req.params.id,
    req.body.status
  );
  res.send(result);
});

const deleteDonation = asyncHandler(async (req, res) => {
  const result = await donationService.deleteDonation(req.params.id);
  res.send(result);
});

module.exports = {
  getAllDonationRequests,
  getMyDonationRequests,
  getRecentDonations,
  getOneDonation,
  getPendingDonations,
  createDonation,
  updateDonation,
  updateDonationStatus,
  updateOnlyStatus,
  deleteDonation,
};
