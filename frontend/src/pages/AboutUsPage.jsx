import React from 'react';

// Dedicated About Us page highlighting OurGlobalService trust, verification process & global reach
export default function AboutUsPage({ onBack, onOpenContact }) {
  const highlights = [
    { title: "100% KYC & Phone Verified", desc: "Every financial and social account undergoes strict multi-step verification before listing." },
    { title: "Global Multi-Region Coverage", desc: "Serving buyers across the USA, UK, Canada, European Union, and Asia with clean residential setups." },
    { title: "Flexible & Risk-Free Payments", desc: "Instant checkout via Paddle (Cards/PayPal), Crypto, or Pay-on-Delivery (COD) for verified buyers." },
    { title: "24/7 Post-Delivery Care", desc: "Dedicated live chat, WhatsApp, and Telegram specialists ready to assist after purchase." }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 my-8 animate-fade-up">
      {/* Top Banner */}
      <div className="bg-darazBlue text-white rounded-xl p-6 sm:p-10 shadow-md border-b-4 border-darazOrange">
        <span className="text-xs text-orange-400 font-bold uppercase tracking-wider">
          About OurGlobalService
        </span>
        <h1 className="text-2xl sm:text-4xl font-black mt-2 leading-tight">
          Your Trusted Global Marketplace for Verified Financial & Digital Accounts
        </h1>
        <p className="text-xs sm:text-sm text-gray-300 mt-3 max-w-3xl leading-relaxed">
          At <strong>OurGlobalService (ourglobalservice.com)</strong>, we bridge the gap for international entrepreneurs, freelancers, and digital agencies needing reliable, ready-to-use PayPal, Venmo, Chime, Cash App, Wise, and WeChat accounts.
        </p>
      </div>

      {/* Core Pillars Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 my-8">
        {highlights.map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-darazOrange transition-all">
            <div className="w-8 h-8 bg-orange-100 text-darazOrange font-black rounded-lg flex items-center justify-center text-sm mb-3">
              0{idx + 1}
            </div>
            <h3 className="font-extrabold text-darazBlue text-sm mb-1.5">{item.title}</h3>
            <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Bottom CTA Strip */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-sm">
        <div>
          <h3 className="text-lg font-extrabold text-darazBlue">Need a Custom Verified Account?</h3>
          <p className="text-xs text-gray-500">Contact our verification desk anytime for custom region requests or bulk pricing.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={onOpenContact} className="bg-darazOrange hover:bg-orange-600 text-white text-xs font-bold px-5 py-2.5 rounded-md cursor-pointer">
            Contact Us ➔
          </button>
          <button onClick={onBack} className="bg-darazBlue hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 rounded-md cursor-pointer">
            Browse Accounts
          </button>
        </div>
      </div>
    </section>
  );
}
