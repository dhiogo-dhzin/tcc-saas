const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const authenticate = require('../middleware/auth');
const { updateUserSubscription } = require('../models/user');

const router = express.Router();

// Criar sessão de checkout
router.post('/create-checkout-session', authenticate, async (req, res) => {
  const { priceId, successUrl, cancelUrl } = req.body;
  const firebaseUid = req.user.uid;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: { firebaseUid },
    });

    res.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Webhook (será montado no index.js)
async function webhookHandler(req, res) {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      const firebaseUid = session.metadata.firebaseUid;
      const endDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // +30 dias
      await updateUserSubscription(firebaseUid, 'active', session.metadata.plan || 'basic', endDate);
      break;
    case 'invoice.payment_failed':
      // Lidar com falha de pagamento
      break;
  }

  res.json({ received: true });
}

module.exports = router;
module.exports.webhook = webhookHandler;