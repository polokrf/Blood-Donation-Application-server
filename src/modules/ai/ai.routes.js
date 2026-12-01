const express = require('express');
const aiController = require('./ai.controller');

const router = express.Router();

router.post('/ai-ask', aiController.ask);

module.exports = router;
