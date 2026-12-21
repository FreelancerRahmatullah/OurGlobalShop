import React from 'react';

// Paddle-কমপ্লায়েন্ট ও OurGlobalShop ব্র্যান্ডিংসহ How It Works সেকশন
export default function TrustSection() {
  const steps = [
    {
      step: "01",
      title: "Select Digital Solution",
      desc: "Choose from USA, UK, EU, or Global payment gateway setup, cloud, and onboarding packages."
    },
    {
      step: "02",
      title: "Secure Global Checkout",
      desc: "Pay safely via Global Cards, Apple Pay, PayPal, or Crypto (USDT) with instant confirmation."
    },
    {
      step: "03",
      title: "Instant Digital Delivery",
      desc: "Receive complete setup documentation, API/onboarding blueprints, and access immediately."
    },
    {
      step: "04",
      title: "24/7 Onboarding Care",
      desc: "Dedicated technical assistance via Live Chat, WhatsApp, or Email with 14-day refund protection."
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 my-10">
      <div className="bg-white rounded-2xl shadow-xs border border-gray-200 p-6 sm:p-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-darazOrange">
            Simple & Secure Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-darazBlue mt-1">
            How OurGlobalShop Works
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            Designed for fast, risk-free global business setup and digital deliveries backed by a 14-day refund guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((item) => (
            <div
              key={item.step}
              className="p-5 rounded-xl bg-gray-50 border border-gray-100 hover:border-darazOrange transition-all"
            >
              <span className="inline-block bg-darazBlue text-white text-xs font-black px-2.5 py-1 rounded mb-3">
                STEP {item.step}
              </span>
              <h3 className="font-bold text-darazBlue text-base mb-1.5">{item.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
