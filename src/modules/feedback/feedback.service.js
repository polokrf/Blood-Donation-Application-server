const { getCollection } = require('../../database/mongo');
const { COLLECTIONS } = require('../../database/collections');

const getFeedbacksCollection = () => getCollection(COLLECTIONS.FEEDBACKS);

async function getFeedbacks() {
  const feedbacks = await getFeedbacksCollection();
  return feedbacks.find().toArray();
}

async function createFeedback(feedback) {
  const feedbacks = await getFeedbacksCollection();
  return feedbacks.insertOne(feedback);
}

module.exports = {
  getFeedbacks,
  createFeedback,
};
