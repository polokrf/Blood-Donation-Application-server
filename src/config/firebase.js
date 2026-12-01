const admin = require('firebase-admin');
const { firebaseServiceKey } = require('./env');

if (!firebaseServiceKey) {
  throw new Error('Missing required environment variable: FB_SERVICE_KEY');
}

let serviceAccount;

try {
  const decoded = Buffer.from(firebaseServiceKey, 'base64').toString('utf8');
  serviceAccount = JSON.parse(decoded);
} catch {
  throw new Error('FB_SERVICE_KEY must be a base64-encoded Firebase service account JSON');
}

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

module.exports = admin;
