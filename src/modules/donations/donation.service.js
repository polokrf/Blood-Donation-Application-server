const { ObjectId } = require('mongodb');
const { getCollection } = require('../../database/mongo');
const { COLLECTIONS } = require('../../database/collections');

const getDonationsCollection = () => getCollection(COLLECTIONS.DONATIONS);
const getUsersCollection = () => getCollection(COLLECTIONS.USERS);

async function getAllDonationRequests({ status, limit, skip }) {
  const donations = await getDonationsCollection();
  const query = {};

  if (status) {
    query.status = status;
  }

  const cursor = donations.find(query).limit(Number(limit)).skip(Number(skip));
  const result = await cursor.toArray();
  const countData = await donations.countDocuments(query);

  return { result, countData };
}

async function getMyDonationRequests({ email, status, limit, skip }) {
  const donations = await getDonationsCollection();
  const query = {};

  if (email) {
    query.requester_email = email;

    if (status) {
      query.status = status;
    }
  }

  const cursor = donations.find(query).limit(Number(limit)).skip(Number(skip));
  const result = await cursor.toArray();
  const countData = await donations.countDocuments(query);

  return { result, countData };
}

async function getRecentDonations(email) {
  const donations = await getDonationsCollection();
  const query = {};

  if (email) {
    query.requester_email = email;
  }

  const cursor = donations.find(query).sort({ createAt: -1 }).limit(3);

  return cursor.toArray();
}

async function getOneDonation(id) {
  const donations = await getDonationsCollection();
  return donations.findOne({ _id: new ObjectId(id) });
}

async function getPendingDonations({ status, limit, skip, sort = 'donation_date', order }) {
  const donations = await getDonationsCollection();
  const query = { status };
  const sortData = {};

  if (order) {
    sortData[sort || 'donation_date'] = order === 'asc' ? 1 : -1;
  }

  const cursor = donations
    .find(query)
    .sort(sortData)
    .limit(Number(limit))
    .skip(Number(skip));

  const result = await cursor.toArray();
  const countData = await donations.countDocuments(query);

  return { result, countData };
}

async function createDonation(donation) {
  const donations = await getDonationsCollection();
  const users = await getUsersCollection();

  donation.status = 'pending';
  donation.createAt = new Date();

  const requester = await users.findOne({ email: donation.requester_email });

  if (!requester || requester.status === 'Blocked') {
    return { blocked: true };
  }

  return { blocked: false, result: await donations.insertOne(donation) };
}

async function updateDonation(id, donation) {
  const donations = await getDonationsCollection();

  return donations.updateOne(
    { _id: new ObjectId(id) },
    { $set: donation }
  );
}

async function updateDonationStatus(id, { status, email, name }) {
  const donations = await getDonationsCollection();

  return donations.updateOne(
    { _id: new ObjectId(id) },
    { $set: { status, donor_email: email, donor_name: name } }
  );
}

async function updateOnlyStatus(id, status) {
  const donations = await getDonationsCollection();

  return donations.updateOne(
    { _id: new ObjectId(id) },
    { $set: { status } }
  );
}

async function deleteDonation(id) {
  const donations = await getDonationsCollection();
  return donations.deleteOne({ _id: new ObjectId(id) });
}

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
