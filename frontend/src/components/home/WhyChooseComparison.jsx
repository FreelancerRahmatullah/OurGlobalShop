import React from 'react';

// সাধারণ জটিল প্রক্রিয়া বনাম OurGlobalShop-এর সহজ সমাধানের ভিজ্যুয়াল তুলনা
export default function WhyChooseComparison() {
  const rows = [
    { feature: 'Setup & Onboarding Time', manual: 'Weeks of trial & rejection', ogs: '⚡ Instant Blueprint & Same-Day Setup' },
    { feature: 'Compliance & Documentation', manual: 'Confusing & incomplete guides', ogs: '✓ Step-by-Step Verified Checklists' },
    { feature: 'Technical Support', manual: 'Slow ticket replies (3–5 days)', ogs: '🎧 24/7 Live Chat, WhatsApp & Telegram' },
    { feature: 'Buyer Financial Safety', manual: 'No refund protection', ogs: '🛡️ 14-Day Money-Back Guarantee' }
  ];

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 my-8">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-5 sm:p-7 text-xs">
        <div className="text-center max-w-xl mx-auto mb-5">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-darazOrange">
            The Smart Advantage
          </span>
          <h2 className="text-lg sm:text-2xl font-black text-darazBlue mt-0.5">
            Why Entrepreneurs Choose OurGlobalShop
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-[11px]">
                <th className="py-2.5 px-3 text-gray-400 font-bold">Key Factor</th>
                <th className="py-2.5 px-3 text-rose-600 font-extrabold">✕ Manual / DIY Setup</th>
                <th className="py-2.5 px-3 text-emerald-700 font-extrabold bg-emerald-50/70 rounded-t-lg">✓ OurGlobalShop Solution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rows.map((r) => (
                <tr key={r.feature}>
                  <td className="py-3 px-3 font-bold text-gray-800">{r.feature}</td>
                  <td className="py-3 px-3 text-gray-500">{r.manual}</td>
                  <td className="py-3 px-3 font-extrabold text-gray-900 bg-emerald-50/40">{r.ogs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
