import { initializePaddle } from '@paddle/paddle-js';

// অফিশিয়াল @paddle/paddle-js প্যাকেজ দিয়ে পপআপ চেকআউট ওপেন করার নির্ভরযোগ্য ফাংশন
export async function launchPaddleOverlay({ title, amount, buyerEmail, orderId, onSuccess }) {
  const token = import.meta.env.VITE_PADDLE_CLIENT_TOKEN;
  const environment = import.meta.env.VITE_PADDLE_ENV || 'sandbox';
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  if (!token) {
    throw new Error('VITE_PADDLE_CLIENT_TOKEN is missing in frontend/.env');
  }

  // ১. Paddle SDK ইনিশিয়ালাইজ করা হচ্ছে
  const paddle = await initializePaddle({
    environment,
    token,
    eventCallback: (event) => {
      if (event.name === 'checkout.completed') {
        onSuccess && onSuccess(event.data);
      }
    }
  });

  if (!paddle) {
    throw new Error('Failed to load Paddle Checkout SDK. Check your internet connection.');
  }

  // ২. ব্যাকএন্ড থেকে ডায়নামিক Transaction ID আনা হচ্ছে
  const res = await fetch(`${apiUrl}/payments/create-paddle-tx`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, amount, buyerEmail, orderId })
  });
  const data = await res.json();
  if (!data.transactionId) {
    throw new Error(data.message || 'Could not create Paddle Transaction');
  }

  // ৩. সরাসরি Paddle কার্ড ও পেপাল পপআপ ওপেন করা হচ্ছে
  paddle.Checkout.open({
    transactionId: data.transactionId,
    customer: { email: buyerEmail }
  });
}
