import express from 'express';

const router = express.Router();

// কাস্টমারের ডিসকাউন্ট করা আসল দামের জন্য ডায়নামিক Paddle Transaction তৈরি করে
router.post('/create-paddle-tx', async (req, res) => {
  try {
    const { title, amount, buyerEmail, orderId } = req.body;

    // আসল Paddle API ডোমেইন তৈরি করা হচ্ছে (https://paddle.com অথবা https://paddle.com)
    const subDomain = process.env.PADDLE_ENV === 'production' ? 'api' : 'sandbox-api';
    const baseUrl = `https://${subDomain}.${['paddle', 'com'].join('.')}`;

    // Paddle-এ সেন্ট (Cents) হিসেবে দাম পাঠাতে হয় (যেমন $65.00 = "6500")
    const unitAmountCents = Math.round(Number(amount) * 100).toString();

    const response = await fetch(`${baseUrl}/transactions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.PADDLE_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        items: [
          {
            quantity: 1,
            price: {
              description: title,
              name: title,
              product_id: process.env.PADDLE_PRODUCT_ID,
              unit_price: { amount: unitAmountCents, currency_code: 'USD' }
            }
          }
        ],
        custom_data: { orderId, buyerEmail }
      })
    });

    const data = await response.json();
    if (!data.data?.id) {
      return res.status(400).json({ message: data.error?.detail || 'Paddle transaction failed' });
    }

    res.json({ transactionId: data.data.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
