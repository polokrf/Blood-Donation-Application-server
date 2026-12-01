const express = require('express');
const feedbackController = require('./feedback.controller');

const router = express.Router();

router.get('/fedBack', feedbackController.getFeedbacks);
router.post('/fedBack', feedbackController.createFeedback);

module.exports = router;
