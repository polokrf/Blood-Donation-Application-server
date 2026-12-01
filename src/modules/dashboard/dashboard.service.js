const { getCollection } = require('../../database/mongo');
const { COLLECTIONS } = require('../../database/collections');

async function getDashboardStats() {
  const users = await getCollection(COLLECTIONS.USERS);
  const donations = await getCollection(COLLECTIONS.DONATIONS);
  const funds = await getCollection(COLLECTIONS.FUNDS);

  const allDonor = await users.countDocuments({ role: 'Donor' });
  const allBloodDonation = await donations.countDocuments();
  const pipeline = [
    {
      $group: {
        _id: null,
        total: { $sum: '$amount_total' },
      },
    },
  ];

  const totalAmount = await funds.aggregate(pipeline).toArray();

  return {
    donor: allDonor,
    request: allBloodDonation,
    totalAmount,
  };
}

module.exports = { getDashboardStats };
