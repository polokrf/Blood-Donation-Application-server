const Groq = require('groq-sdk');
const { groqApiKey } = require('./env');

if (!groqApiKey) {
  throw new Error('Missing required environment variable: AI_GROQ_API');
}

module.exports = new Groq({ apiKey: groqApiKey });
