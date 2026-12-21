import React, { useState } from 'react';
import { scrollToSection } from '../utils/scrollToSection';

// Organic Google SEO Traffic ও Paddle Compliance-এর জন্য প্রফেশনাল Resource & Guides Hub
export default function GuidesPage({ onBack }) {
  const [selectedArticle, setSelectedArticle] = useState(0);

  const articles = [
    {
      tag: 'Payment Setup',
      title: 'How to Configure Multi-Currency Gateways for Global E-Commerce',
      readTime: '4 min read',
      summary: 'Learn the exact compliance steps, business documentation, and webhook architecture required to accept USD, EUR, and GBP payments smoothly.',
      points: [
        'Ensure clear Terms of Service, Privacy Policy, and 14-Day Refund Policy are visible in your website footer.',
        'Use verified business registration details and consistent domain emails (e.g., support@yourdomain.com).',
        'Configure automated webhook listeners to fulfill digital orders immediately after payment confirmation.'
      ]
    },
    {
      tag: 'Global Banking & IBAN',
      title: 'Managing International Payouts with Multi-Currency Accounts',
      readTime: '5 min read',
      summary: 'A practical guide for freelancers and digital agencies handling cross-border client invoices in USD, GBP, and EUR without high FX fees.',
      points: [
        'Separate local operating expenses from international USD/EUR treasury balances.',
        'Always match your payout beneficiary name with your verified business or individual KYC profile.',
        'Keep downloadable PDF invoices for every client transaction to simplify annual tax reporting.'
      ]
    },
    {
      tag: 'Security & Compliance',
      title: 'Protecting Digital Marketplaces Against Fraud & Chargebacks',
      readTime: '3 min read',
      summary: 'Best practices for verifying digital deliveries, securing customer credentials, and maintaining a 99%+ dispute-free record.',
      points: [
        'Never dispatch digital assets before payment gateway confirmation or verified on-chain Crypto TxID checks.',
        'Provide clear step-by-step onboarding documentation inside the customer dashboard.',
        'Offer fast in-app support tickets so buyers can resolve setup questions within minutes.'
      ]
    }
  ];

  const current = articles[selectedArticle];

  return (
    <section className="max-w-6xl mx-auto px-4 my-6 animate-fade-up">
      <div className="bg-darazBlue text-white p-6 rounded-2xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-orange-400">
            OurGlobalShop Knowledge Hub
          </span>
          <h1 className="text-xl sm:text-2xl font-black mt-0.5">
            Global Business & Payment Setup Guides
          </h1>
        </div>
        <button onClick={onBack} className="bg-darazOrange hover:bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded-lg cursor-pointer shrink-0">
          ← Back to Store
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
        <div className="lg:col-span-5 space-y-2.5">
          {articles.map((art, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedArticle(idx)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedArticle === idx
                  ? 'bg-indigo-50/70 border-indigo-600 ring-1 ring-indigo-600'
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex justify-between items-center text-[10px] font-bold text-indigo-600 mb-1">
                <span>{art.tag}</span>
                <span className="text-gray-400">{art.readTime}</span>
              </div>
              <h3 className="font-extrabold text-gray-900 text-sm leading-snug">{art.title}</h3>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 shadow-xs p-6 space-y-4">
          <span className="inline-block bg-orange-50 text-darazOrange font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase">
            {current.tag} • {current.readTime}
          </span>
          <h2 className="text-lg sm:text-xl font-black text-darazBlue leading-snug">{current.title}</h2>
          <p className="text-gray-600 leading-relaxed text-xs sm:text-sm">{current.summary}</p>
          <div className="bg-gray-50 border border-gray-200/80 rounded-xl p-4 space-y-2">
            <h4 className="font-extrabold text-gray-900">Key Takeaways:</h4>
            <ul className="space-y-1.5 text-gray-700 list-disc pl-4">
              {current.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>
          <button
            onClick={() => {
              onBack();
              setTimeout(() => scrollToSection('catalog'), 100);
            }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2.5 rounded-lg cursor-pointer"
          >
            Explore Our Setup Packages ➔
          </button>
        </div>
      </div>
    </section>
  );
}
