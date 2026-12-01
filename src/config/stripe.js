const Stripe = require('stripe');
const { stripeSecretKey } = require('./env');

if (!stripeSecretKey) {
  throw new Error('Missing required environment variable: Payment');
}

module.exports = new Stripe(stripeSecretKey);
