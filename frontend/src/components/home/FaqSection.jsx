import React, { useState } from 'react';

// ক্লিক করলে উত্তর খুলে যাওয়া ইন্টার‍্যাক্টিভ FAQ সেকশন
export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'How fast will I receive my verified account after payment?',
      a: 'Most verified accounts (PayPal, Venmo, Chime, Cash App, Wise, WeChat) are dispatched within 5 to 15 minutes directly to your Buyer Dashboard and registered email.'
    },
    {
      q: 'What comes inside the account delivery package?',
      a: 'You receive full login credentials, verified recovery email access, 2FA authenticator backup keys, linked bank/card details (if applicable), and a step-by-step clean IP login guide.'
    },
    {
      q: 'How does Pay-on-Delivery (COD) verification work?',
      a: 'For eligible verified buyers, our support agent shows live screen proof of the active account via WhatsApp or Telegram before you complete the payment.'
    },
    {
      q: 'What if I face any login issue after receiving the account?',
      a: 'Every purchase is covered by our 14-Day Replacement Warranty. Contact our 24/7 Live Chat or WhatsApp desk with your Order ID for immediate replacement or assistance.'
    }
  ];

  return (
    <section className="max-w-4xl mx-auto px-4 my-12">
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
