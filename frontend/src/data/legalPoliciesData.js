// অ্যাডমিনের আইনি সুরক্ষা ও Paddle Merchant of Record কমপ্লায়েন্স-রেডি লিগ্যাল টেক্সট
export const getLegalPolicies = (supportEmail) => ({
  terms: {
    title: 'Terms of Service & User Agreement',
    intro:
      'Welcome to OurGlobalShop (ourglobalshop.com). By accessing our website, creating an account, or purchasing any digital product, you agree to be legally bound by these Terms of Service.',
    sections: [
      {
        heading: '1. Scope of Digital Services',
        body: 'OurGlobalShop provides digital business setup blueprints, payment gateway integration documentation, cloud infrastructure guides, and technical consulting resources. We do not act as a bank, financial institution, or third-party account broker.'
      },
      {
        heading: '2. Merchant of Record & Billing (Paddle.com)',
        body: 'Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders, handling payment processing, global sales tax/VAT compliance, and customer billing inquiries.'
      },
      {
        heading: '3. Lawful Use & User Responsibility',
        body: 'You agree to use all purchased guides, tools, and consulting deliverables strictly in compliance with applicable local and international laws as well as third-party platform terms. You are solely responsible for how you implement any technical setup.'
      },
      {
        heading: '4. Limitation of Liability & Indemnification',
        body: 'All digital resources are provided on an "AS-IS" and "AS-AVAILABLE" basis. To the maximum extent permitted by law, OurGlobalShop and its operators shall not be liable for any indirect, incidental, or consequential damages, loss of profits, or third-party platform restrictions. Our total cumulative liability shall never exceed the exact amount paid by you for the specific order. You agree to indemnify and hold harmless OurGlobalShop from any claims arising from your misuse of our services.'
      }
    ]
  },
  privacy: {
    title: 'Privacy Policy (GDPR & Global Standards)',
    intro:
      'OurGlobalShop (ourglobalshop.com) is committed to safeguarding your personal privacy in accordance with international data protection standards.',
    sections: [
      {
        heading: '1. Data We Collect',
        body: 'We collect only essential information required to fulfill your digital orders and maintain your account: your name, verified email address, billing country/postal code, and order history.'
      },
      {
        heading: '2. Secure Payment Processing',
        body: 'We never collect, view, or store your credit card, bank, or PayPal credentials. All financial transactions are encrypted and processed directly by Paddle.com under PCI-DSS Level 1 security standards.'
      },
      {
        heading: '3. Third-Party Services & Data Protection',
        body: 'We use trusted infrastructure providers (such as Google OAuth for secure login and encrypted cloud storage) solely to operate the platform. We never sell, rent, or trade your personal information. To request data deletion, email ' + supportEmail + '.'
      }
    ]
  },
  refund: {
    title: '14-Day Refund & Cancellation Policy',
    intro:
      'Customer satisfaction is our priority. All digital setup packages and consulting services purchased on OurGlobalShop (ourglobalshop.com) are covered by our transparent 14-Day Refund Policy.',
    sections: [
      {
        heading: '1. 14-Day Refund Eligibility',
        body: 'If you are dissatisfied with your purchase or if a digital deliverable is not provided as described within 14 calendar days of the transaction date, you are eligible for a full refund.'
      },
      {
        heading: '2. Fast Refund Processing',
        body: 'To request a refund or cancellation, contact our 24/7 support desk at ' + supportEmail + ' with your Order ID, or contact Paddle Buyer Support directly. Approved refunds are credited back to your original payment method within 3 to 5 business days.'
      }
    ]
  }
});
