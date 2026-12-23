import React from 'react';
import { scrollToSection } from '../../utils/scrollToSection';

// ল্যাপটপ স্ক্রিনে এক লাইনে সুন্দরভাবে ফিট হওয়া কুইক ইন্টেন্ট বার
export default function SmartIntentBar({ onSelectIntent }) {
  const prompts = [
    { label: '💳 Global Cards & PayPal', cat: 'PayPal' },
    { label: '🌍 Multi-Currency IBAN', cat: 'Wise' },
    { label: '🏦 US Fintech Setup', cat: 'Chime' },
    { label: '₿ Crypto & Web3 API', cat: 'Crypto' }
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
      <span className="text-[11px] font-extrabold text-indigo-600 uppercase tracking-wider flex items-center gap-1 shrink-0">
        <span>✨</span> Quick Goal:
      </span>
      <div className="flex flex-wrap items-center gap-1.5">
        {prompts.map((p) => (
          <button
            key={p.cat}
            type="button"
            onClick={() => { onSelectIntent(p.cat); scrollToSection('catalog'); }}
            className="px-2.5 py-1 rounded-full bg-gray-50 hover:bg-indigo-600 text-gray-700 hover:text-white border border-gray-200 hover:border-indigo-600 font-bold text-[11px] transition-all cursor-pointer whitespace-nowrap"
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
