// Fiverr ডেমো মোড অন/অফ সুইচ (ফাইনাল প্রোডাকশনের সময় false করে দিলেই সব ডেমো বাটন গায়েব হয়ে যাবে)
export const ENABLE_FIVERR_DEMO = true;

export const DEMO_BUYER_USER = {
  id: 'demo-buyer-001',
  name: 'Alex Morgan (Demo)',
  email: 'demo.buyer@ourglobalshop.com',
  role: 'buyer',
  country: 'United States',
  walletBalance: 125.00,
  referralCode: 'OGS-DEMO99',
  hasPassword: true
};

export const DEMO_ADMIN_USER = {
  id: 'demo-admin-001',
  name: 'OGS Store Admin',
  email: 'admin@ourglobalshop.com',
  role: 'admin',
  country: 'United States',
  hasPassword: true
};

export const DEMO_SAMPLE_ORDERS = [
  {
    orderId: 'OGS-984521',
    productTitle: 'USA PayPal Business Gateway Setup (Verified Blueprint)',
    amount: 65,
    country: 'United States',
    buyerEmail: 'demo.buyer@ourglobalshop.com',
    contactHandle: '@alex_morgan_us',
    paymentMethod: 'paddle',
    status: 'Delivered',
    credentials: 'Portal Access: https://ourglobalshop.com Config Key: OGS-LIVE-8842-US\n24/7 Support PIN: 4920',
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    orderId: 'OGS-984599',
    productTitle: 'Wise Multi-Currency IBAN Onboarding Pack',
    amount: 55,
    country: 'United Kingdom',
    buyerEmail: 'sarah.uk@clientmail.com',
    contactHandle: '+447911123456 | TxID: 9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c',
    paymentMethod: 'crypto',
    status: 'Verifying Crypto TxID',
    createdAt: new Date().toISOString()
  }
];
