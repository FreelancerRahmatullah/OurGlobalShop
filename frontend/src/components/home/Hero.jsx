import React from 'react';
import { scrollToSection } from '../../utils/scrollToSection';

// গেটওয়ের নাম বাদ দিয়ে সরাসরি Cards, PayPal, Crypto ও COD দেখানো প্রিমিয়াম হিরো ব্যানার
export default function Hero({ onOpenContact }) {
  return (
    <div className="bg-gradient-to-r from-darazBlue via-slate-900 to-orange-950 text-white p-5 sm:p-7 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-5 relative overflow-hidden">
      <div className="max-w-xl space-y-2.5 z-10">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-orange-300 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
          <span>🛡️ 14-Day Warranty</span>
          <span>•</span>
          <span>⚡ 5–15 Min Delivery</span>
        </div>

        <h1 className="text-xl sm:text-3xl font-black leading-tight">
          Verified <span className="text-darazOrange">PayPal, Venmo, Chime & Wise</span> Accounts
        </h1>

        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
          100% KYC & phone-verified global accounts ready for instant use. Pay securely via <strong>Cards, PayPal, Crypto</strong>, or <strong>Pay-on-Delivery</strong>.
        </p>

        <div className="pt-1 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollToSection('catalog')}
            className="btn-shine bg-darazOrange hover:bg-orange-600 text-white font-bold px-4 py-2 rounded-lg text-xs cursor-pointer shadow-sm"
          >
            Browse Accounts ➔
          </button>
          <button
            type="button"
            onClick={() => onOpenContact && onOpenContact()}
            className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-4 py-2 rounded-lg text-xs cursor-pointer"
          >
            💬 Custom Account Request
          </button>
        </div>
      </div>

      {/* ডানপাশের মিনি ট্রাস্ট হাইলাইট বক্স */}
      <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-200 bg-white/5 border border-white/10 p-3.5 rounded-xl shrink-0 w-full md:w-auto z-10">
        <div>✅ <strong>100%</strong> KYC Verified</div>
        <div>🌍 <strong>USA/UK/EU</strong> Ready</div>
        <div>💳 <strong>Cards, Crypto & COD</strong></div>
        <div>🎧 <strong>24/7</strong> Live Support</div>
      </div>
    </div>
  );
}
