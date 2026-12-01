const stripe = require('../../config/stripe');
const { clientUrl } = require('../../config/env');
const { getCollection } = require('../../database/mongo');
const { COLLECTIONS } = require('../../database/collections');
const { generateTrackingId } = require('../../utils/trackingId');

const getFundsCollection = () => getCollection(COLLECTIONS.FUNDS);

async function createCheckoutSession(paymentInfo) {
  const amount = parseInt(paymentInfo.amount * 100);

  const session = await stripe.checkout.sessions.create({
    line_items: [
      {
        price_data: {
          currency: 'USD',
          unit_amount: amount,
          product_data: {
            name: paymentInfo.name,
          },
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    customer_email: paymentInfo.email,
    metadata: {
      founderName: paymentInfo.name,
      email: paymentInfo.email,
    },
    success_url: `${clientUrl}/dashboard/payment-success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${clientUrl}/dashboard/payment-canceled`,
  });

  return session.url;
}

async function savePaymentInfo(sessionId) {
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const transactionId = session.payment_intent;
  const funds = await getFundsCollection();

  const existingPayment = await funds.findOne({ transaction: transactionId });

  if (existingPayment) {
    return { duplicate: true };
  }

  if (session.payment_status !== 'paid') {
    return null;
  }

  const TrackingId = generateTrackingId();
  const totalAmount = parseInt(session.amount_total / 100);
  const date = new Date();

  const info = {
    transaction: session.payment_intent,
    name: session.metadata.founderName,
    email: session.customer_email,
    crd_own_name: session.name,
    country: session.country,
    amount_total: totalAmount,
    paymentAt: date,
    TrackingId,
  };

  const saveInfo = await funds.insertOne(info);

  return {
    transactionId: session.payment_intent,
    TrackingId,
    saveInfo,
  };
}

module.exports = {
  createCheckoutSession,
  savePaymentInfo,
};
