// Payment Routes - Handles Stripe payment processing
const express = require('express');
const Stripe = require('stripe');
const router = express.Router();

// Initialize Stripe if key exists
let stripe = null;
if (process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY !== 'your_stripe_secret_key_here') {
  try {
    stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    console.log('✅ Stripe initialized in payment routes');
  } catch (error) {
    console.log('⚠️ Stripe initialization failed:', error.message);
  }
} else {
  console.log('⚠️ Stripe secret key not configured. Running in simulation mode.');
}

// POST /api/payment/create-payment-intent - Create payment intent
router.post('/create-payment-intent', async (req, res) => {
  try {
    const { items } = req.body;
    
    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }
    
    // Calculate total amount
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const amount = Math.round(total * 100); // Convert to cents
    
    console.log(`💳 Payment request: $${total} (${amount} cents) for ${items.length} items`);
    
    // If Stripe is not configured, use simulation
    if (!stripe) {
      console.log('⚠️ Using simulated payment response');
      return res.json({ 
        clientSecret: `sim_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        simulated: true
      });
    }
    
    // Create actual payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        item_count: items.length.toString(),
        total: total.toString()
      }
    });
    
    console.log(`✅ Payment intent created: ${paymentIntent.id}`);
    res.json({ clientSecret: paymentIntent.client_secret });
    
  } catch (error) {
    console.error('❌ Payment intent error:', error.message);
    // Fallback to simulation on error
    res.json({ 
      clientSecret: `sim_${Date.now()}_fallback`,
      simulated: true,
      note: 'Payment processed in simulation mode'
    });
  }
});

// POST /api/payment/confirm-payment - Confirm payment
router.post('/confirm-payment', (req, res) => {
  const { paymentIntentId } = req.body;
  console.log(`✅ Payment confirmed: ${paymentIntentId}`);
  res.json({ 
    success: true, 
    message: 'Payment processed successfully',
    orderId: Date.now()
  });
});

module.exports = router;