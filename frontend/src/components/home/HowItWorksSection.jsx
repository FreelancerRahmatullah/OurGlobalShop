import React from 'react';

// নতুন বায়ারদের কেনার প্রক্রিয়া ৩টি সহজ ধাপে দেখানোর ভিজ্যুয়াল কার্ড
export default function HowItWorksSection() {
  const steps = [
    {
      num: '01',
      icon: '🎯',
      title: 'Select Your Solution',
      desc: 'Choose a single gateway setup, cloud tool, or build a 20% OFF custom bundle.'
    },
    {
      num: '02',
      icon: '🔒',
      title: 'Instant Secure Checkout',
      desc: 'Pay safely via Global Cards, Apple Pay, PayPal (Paddle MoR), or USDT Crypto.'
    },
    {
      num: '03',
      icon: '⚡',
      title: 'Immediate Vault Delivery',
      desc: 'Access setup blueprints & credentials right inside your dashboard with 24/7 support.'
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 my-6">
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-xs p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 border-b border-gray-100 pb-3">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-darazOrange">
              Simple & Transparent Process
            </span>
            <h2 className="text-base sm:text-xl font-black text-darazBlue">
              How OurGlobalShop Works in 3 Easy Steps
            </h2>
          </div>
          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            ⏱️ Average Setup Time: &lt; 10 Minutes
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((st) => (
            <div
              key={st.num}
              className="relative p-4 rounded-xl bg-gray-50/80 border border-gray-200/80 hover:border-indigo-400 transition-all group"
            >
              <span className="absolute top-3 right-3 text-2xl font-black text-gray-200 group-hover:text-indigo-200 transition-colors select-none">
                {st.num}
              </span>
              <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white text-base flex items-center justify-center mb-2.5 shadow-xs">
                {st.icon}
              </div>
              <h3 className="font-extrabold text-gray-900 text-xs sm:text-sm">{st.title}</h3>
              <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
