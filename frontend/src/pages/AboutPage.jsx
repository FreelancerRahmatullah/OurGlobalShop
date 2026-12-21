import React from 'react';

// OurGlobalService সম্পর্কে বিস্তারিত ও বিশ্বাসযোগ্য তথ্য পেজ
export default function AboutPage({ onBack }) {
  return (
    <section className="max-w-5xl mx-auto px-4 my-8 animate-fade-up">
      <div className="bg-darazBlue text-white p-6 sm:p-8 rounded-2xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-orange-400">About OurGlobalService</span>
          <h1 className="text-2xl sm:text-3xl font-black mt-1">Trusted Global Digital Accounts Marketplace</h1>
        </div>
        <button
          onClick={onBack}
          className="bg-darazOrange hover:bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded-lg cursor-pointer shrink-0"
        >
          ← Back to Store
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6 sm:p-8 space-y-5 text-xs sm:text-sm text-gray-600 leading-relaxed">
        <p>
          <strong>OurGlobalService (ourglobalservice.com)</strong> is an international digital marketplace dedicated to providing verified USA, UK, EU, and Asian payment, banking, and social accounts for freelancers, agencies, and global entrepreneurs.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-2 text-xs">
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
            <div className="text-xl mb-1">🛡️</div>
            <h3 className="font-extrabold text-gray-900">100% KYC & Phone Verified</h3>
            <p className="text-gray-500 mt-1">Every account is freshly prepared on clean residential IPs with full recovery access.</p>
          </div>
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
            <div className="text-xl mb-1">⚡</div>
            <h3 className="font-extrabold text-gray-900">Fast 5–15 Min Delivery</h3>
            <p className="text-gray-500 mt-1">Automated tracking and instant credential dispatch straight to your buyer dashboard.</p>
          </div>
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
            <div className="text-xl mb-1">🎧</div>
            <h3 className="font-extrabold text-gray-900">14-Day Replacement Care</h3>
            <p className="text-gray-500 mt-1">Backed by our 24/7 post-delivery support team via Live Chat, WhatsApp, and Telegram.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
