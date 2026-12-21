import React from 'react';
import { useContactLinks } from '../hooks/useContactLinks';
import { getLegalPolicies } from '../data/legalPoliciesData';

// অ্যাডমিন প্রোটেক্টেড ও Paddle-কমপ্লায়েন্ট লিগ্যাল পলিসি পেজ
export default function LegalPolicyPage({ pageType, onBack }) {
  const { supportEmail } = useContactLinks();
  const policies = getLegalPolicies(supportEmail);
  const current = policies[pageType] || policies.terms;

  return (
    <section className="max-w-4xl mx-auto px-4 my-6 animate-fade-up">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6 sm:p-8 space-y-5 text-xs sm:text-sm text-gray-600 leading-relaxed">
        <div className="flex justify-between items-center border-b pb-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">
              OurGlobalShop Legal & Compliance
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-darazBlue mt-0.5">
              {current.title}
            </h1>
          </div>
          <button onClick={onBack} className="text-xs font-bold text-indigo-600 hover:underline cursor-pointer shrink-0">
            ← Back to Store
          </button>
        </div>

        <p className="text-[11px] text-gray-400">
          Effective Date: December 21, 2026 • Official Domain: <strong>ourglobalshop.com</strong> • Contact: <strong>{supportEmail}</strong>
        </p>

        <p className="text-gray-700 font-medium">{current.intro}</p>

        <div className="space-y-4 pt-1">
          {current.sections.map((sec, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-gray-50 border border-gray-200/80 space-y-1.5">
              <h2 className="text-xs sm:text-sm font-extrabold text-darazBlue">{sec.heading}</h2>
              <p className="text-xs text-gray-600 leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
