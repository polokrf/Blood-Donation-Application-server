const { getCollection } = require('../../database/mongo');
const { COLLECTIONS } = require('../../database/collections');

const getFundsCollection = () => getCollection(COLLECTIONS.FUNDS);

async function getFunds({ sort = 'amount_total', order, limit, skip }) {
  const funds = await getFundsCollection();
  const sortQuery = {};

  if (order) {
    sortQuery[sort || 'amount_total'] = order === 'asc' ? 1 : -1;
  }

  const cursor = funds
    .find()
    .sort(sortQuery)
    .limit(Number(limit))
    .skip(Number(skip));

  const result = await cursor.toArray();
  const count = await funds.countDocuments();

  return { count, result };
}

module.exports = {
  getFunds,
};
