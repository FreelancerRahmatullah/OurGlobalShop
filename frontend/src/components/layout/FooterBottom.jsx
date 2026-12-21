import React from 'react';

// গেটওয়ের নাম বাদ দিয়ে সরাসরি আন্তর্জাতিক পেমেন্ট মেথড লোগো দেখানোর ফুটার বার
export default function FooterBottom() {
  return (
    <div className="mt-8 pt-5 border-t border-white/15 flex flex-col xl:flex-row justify-between items-center gap-3 text-[11px] text-gray-300">
      {/* বাম পাশে কপিরাইট */}
      <p className="text-center xl:text-left shrink-0">
        © {new Date().getFullYear()} <strong className="text-white">OurGlobalService</strong>. All rights reserved.
      </p>

      {/* মাঝখানে আন্তর্জাতিক সাপোর্টেড পেমেন্ট মেথড ব্যাজ */}
      <div className="flex flex-wrap sm:flex-nowrap justify-center items-center gap-1.5">
        {/* VISA */}
        <span className="inline-flex items-center bg-white text-[#1A1F71] font-black italic text-[11px] px-2.5 py-1 rounded">
          VISA
        </span>

        {/* MasterCard */}
        <span className="inline-flex items-center gap-1 bg-slate-900 border border-slate-700 text-white font-bold text-[10px] px-2.5 py-1 rounded">
          <span className="inline-flex -space-x-1">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90 inline-block"></span>
          </span>
          MasterCard
        </span>

        {/* PayPal */}
        <span className="inline-flex items-center gap-1 bg-white text-[#003087] font-black text-[10px] px-2.5 py-1 rounded">
          <svg className="w-3 h-3 fill-[#0079C1]" viewBox="0 0 24 24"><path d="M7.5 21H4.8l2.7-16.4h6.4c2.8 0 4.7 1.4 4.3 4.1-.4 2.8-2.4 4.3-5.3 4.3H10.5L9.2 21H7.5z"/></svg>
          PayPal
        </span>

        {/* Apple Pay */}
        <span className="inline-flex items-center bg-white text-black font-extrabold text-[10px] px-2.5 py-1 rounded">
           Pay
        </span>

        {/* Google Pay */}
        <span className="inline-flex items-center bg-white text-gray-800 font-extrabold text-[10px] px-2.5 py-1 rounded">
          <span className="text-blue-600 font-black mr-0.5">G</span> Pay
        </span>

        {/* Crypto / USDT */}
        <span className="inline-flex items-center gap-1 bg-emerald-500 text-slate-950 font-black text-[10px] px-2.5 py-1 rounded whitespace-nowrap">
          ₿ USDT / Crypto
        </span>
      </div>

      {/* ডান পাশে কারেন্সি ও ভাষা ব্যাজ */}
      <div className="bg-white/10 border border-white/15 px-2.5 py-1 rounded-lg text-white font-bold text-[11px] shrink-0">
        🇺🇸 USD ($) | EN
      </div>
    </div>
  );
}
