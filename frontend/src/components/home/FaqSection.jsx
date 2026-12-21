import React, { useState } from 'react';

// Paddle-কমপ্লায়েন্ট ও COD-মুক্ত ইন্টার‍্যাক্টিভ FAQ সেকশন
export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'How fast will I receive my digital setup package after payment?',
      a: 'All digital setup blueprints, cloud configurations, and onboarding guides are delivered instantly (within 5 to 15 minutes) directly to your Buyer Dashboard and registered email.'
    },
    {
      q: 'What is included in each business solution package?',
      a: 'You receive complete step-by-step merchant integration documentation, compliance checklists, API/webhook setup instructions, and priority onboarding support from our technical team.'
    },
    {
      q: 'How does the 14-Day Money-Back & Refund Guarantee work?',
      a: 'If any digital solution is not delivered as described or faces a verified technical issue within 14 days of purchase, contact our support desk for a full refund or free replacement.'
    },
    {
      q: 'Which payment methods are supported for international buyers?',
      a: 'We accept Visa, MasterCard, Apple Pay, Google Pay, PayPal (processed securely via Paddle.com), as well as zero-fee Crypto (USDT TRC20 / BEP20).'
    }
  ];

  return (
    <section id="faq" className="max-w-4xl mx-auto px-4 my-12">
      <div className="text-center mb-6">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">Got Questions?</span>
        <h2 className="text-2xl font-black text-darazBlue mt-1">Frequently Asked Questions</h2>
      </div>

      <div className="space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="bg-white rounded-xl border border-gray-200 shadow-2xs overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="w-full px-5 py-4 text-left flex justify-between items-center gap-4 font-extrabold text-xs sm:text-sm text-gray-900 hover:text-indigo-600 cursor-pointer"
              >
                <span>{item.q}</span>
                <span className="text-indigo-600 font-black text-base shrink-0">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-xs text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
