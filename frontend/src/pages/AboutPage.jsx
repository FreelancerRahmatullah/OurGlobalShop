import React from 'react';

// Paddle-কমপ্লায়েন্ট ও প্রফেশনাল About Us পেজ
export default function AboutPage({ onBack }) {
  return (
    <section className="max-w-5xl mx-auto px-4 my-6 animate-fade-up">
      <div className="bg-darazBlue text-white p-6 sm:p-8 rounded-2xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-orange-400">
            About OurGlobalShop
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mt-1">
            Global Digital Business & Payment Solutions
          </h1>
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
          <strong>OurGlobalShop (ourglobalshop.com)</strong> is an international digital solutions platform dedicated to helping freelancers, agencies, and global entrepreneurs configure cross-border payment gateways, multi-currency business workflows, and cloud growth infrastructure.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-2 text-xs">
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
            <div className="text-xl mb-1">🛡️</div>
            <h3 className="font-extrabold text-gray-900">14-Day Refund Protection</h3>
            <p className="text-gray-500 mt-1">
              Every digital setup package and consulting service is backed by our transparent 14-day money-back guarantee.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
            <div className="text-xl mb-1">⚡</div>
            <h3 className="font-extrabold text-gray-900">Instant Digital Dispatch</h3>
            <p className="text-gray-500 mt-1">
              Automated order tracking and immediate digital access delivered directly to your email and Buyer Dashboard.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
            <div className="text-xl mb-1">🎧</div>
            <h3 className="font-extrabold text-gray-900">24/7 Onboarding Care</h3>
            <p className="text-gray-500 mt-1">
              Dedicated technical specialists available around the clock via Live Chat, WhatsApp, and Email.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
