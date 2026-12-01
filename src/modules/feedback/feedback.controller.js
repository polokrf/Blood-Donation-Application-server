const asyncHandler = require('../../utils/asyncHandler');
const feedbackService = require('./feedback.service');

const getFeedbacks = asyncHandler(async (req, res) => {
  const result = await feedbackService.getFeedbacks();
  res.send(result);
});

const createFeedback = asyncHandler(async (req, res) => {
  const result = await feedbackService.createFeedback(req.body);
  res.send(result);
});

module.exports = {
  getFeedbacks,
  createFeedback,
};
