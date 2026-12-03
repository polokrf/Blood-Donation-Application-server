const path = require('path');

require('dotenv').config({
  path: path.resolve(__dirname, '../../.env'),
  quiet: true,
});

const mongoUser = process.env.Bd_Name;
const mongoPassword = process.env.Bd_Key;

module.exports = {
  port: process.env.PORT || 3000,
  clientUrl: process.env.Bd_Clint,
  mongo: {
    uri: `mongodb+srv://${mongoUser}:${mongoPassword}@cluster0.jkj46mi.mongodb.net/?appName=Cluster0`,
    dbName: 'blood-server',
  },
  firebaseServiceKey: process.env.FB_SERVICE_KEY,
  stripeSecretKey: process.env.Payment,
  groqApiKey: process.env.AI_GROQ_API,
  openRouter_api_key: process.env.OPENROUTER_API_KEY,
  openRouter_embedding_model:process.env.OPENROUTER_EMBEDDING_MODEL,
};
