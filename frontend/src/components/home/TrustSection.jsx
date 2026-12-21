import React from 'react';

export default function TrustSection() {
  // Step-by-step purchase process for international buyers
  const steps = [
    {
      step: "01",
      title: "Select Verified Account",
      desc: "Choose from USA, UK, EU, or Global PayPal, Venmo, Chime, Payoneer, or WeChat accounts."
    },
    {
      step: "02",
      title: "Flexible Global Checkout",
      desc: "Pay via Paddle (Cards/PayPal), Crypto, or select Pay-on-Delivery for verified orders."
    },
    {
      step: "03",
      title: "Instant Delivery & Setup",
      desc: "Receive full login credentials, recovery email, and IP setup guide immediately."
    },
    {
      step: "04",
      title: "24/7 Post-Delivery Care",
      desc: "Dedicated technical assistance via Live Chat, WhatsApp, or Telegram after purchase."
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 my-10">
      {/* How It Works Banner */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-darazOrange">
            Simple & Secure Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-darazBlue mt-1">
            How Our Global Service Works
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            Designed for fast, risk-free global digital transactions with full replacement protection.
          </p>
        </div>

        {/* 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => (
            <div
              key={item.step}
              className="p-5 rounded-lg bg-gray-50 border border-gray-100 hover:border-darazOrange transition-all"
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
