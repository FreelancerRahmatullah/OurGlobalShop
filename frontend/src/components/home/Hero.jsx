import React from 'react';
import { scrollToSection } from '../../utils/scrollToSection';

// Paddle কমপ্লায়েন্স-রেডি ও COD-মুক্ত প্রফেশনাল হিরো ব্যানার
export default function Hero({ onOpenContact }) {
  return (
    <div className="bg-gradient-to-r from-darazBlue via-slate-900 to-orange-950 text-white p-5 sm:p-7 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-5 relative overflow-hidden">
      <div className="max-w-xl space-y-2.5 z-10">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-orange-300 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
          <span>🛡️ 14-Day Refund Guarantee</span>
          <span>•</span>
          <span>⚡ Instant Digital Delivery</span>
        </div>

        <h1 className="text-xl sm:text-3xl font-black leading-tight">
          Global <span className="text-darazOrange">Payment Setup, Cloud & Business</span> Solutions
        </h1>

        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
          International business onboarding, multi-currency payment integrations, and digital growth tools. Checkout securely via <strong>Global Cards, Apple Pay, PayPal</strong>, or <strong>Crypto</strong>.
        </p>

        <div className="pt-1 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollToSection('catalog')}
            className="btn-shine bg-darazOrange hover:bg-orange-600 text-white font-bold px-4 py-2 rounded-lg text-xs cursor-pointer shadow-sm"
          >
            Explore Services ➔
          </button>
          <button
            type="button"
            onClick={() => onOpenContact && onOpenContact()}
            className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-4 py-2 rounded-lg text-xs cursor-pointer"
          >
            💬 Custom Setup Request
          </button>
        </div>
      </div>

      {/* ডানপাশের মিনি ট্রাস্ট হাইলাইট বক্স */}
      <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-200 bg-white/5 border border-white/10 p-3.5 rounded-xl shrink-0 w-full md:w-auto z-10">
        <div>✅ <strong>100%</strong> Verified Tools</div>
        <div>🌍 <strong>USA/UK/EU</strong> Ready</div>
        <div>💳 <strong>Cards, PayPal & Crypto</strong></div>
        <div>🎧 <strong>24/7</strong> Live Support</div>
      </div>
    </div>
  );
}
