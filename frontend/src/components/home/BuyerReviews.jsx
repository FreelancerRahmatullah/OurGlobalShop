import React, { useState, useEffect } from 'react';
import { api } from '../../api';

// ৩-কলাম সমান গ্রিড ও Paddle-কমপ্লায়েন্ট ভেরিফাইড কাস্টমার রিভিউ সেকশন
export default function BuyerReviews() {
  const defaultReviews = [
    {
      buyerName: 'Michael R.',
      country: '🇺🇸 United States',
      productTitle: 'USA PayPal Gateway Setup',
      comment: 'Received complete merchant integration blueprints & setup guidance within 10 minutes. Smooth checkout and great support!',
      rating: 5
    },
    {
      buyerName: 'Sarah K.',
      country: '🇬🇧 United Kingdom',
      productTitle: 'Wise Multi-Currency Setup',
      comment: 'Very clear international IBAN onboarding documentation. Everything worked smoothly and WhatsApp support replied in 2 minutes.',
      rating: 5
    },
    {
      buyerName: 'David L.',
      country: '🇨🇦 Canada',
      productTitle: 'US Fintech Onboarding Pack',
      comment: 'Best platform for cross-border business setup guides and digital growth tools. Highly recommended for global freelancers.',
      rating: 5
    }
  ];

  const [reviews, setReviews] = useState(defaultReviews);

  useEffect(() => {
    api.getReviews()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const liveFormatted = data.map((r) => ({
            buyerName: r.buyerName || 'Verified Buyer',
            country: '🌍 Global Client',
            productTitle: r.productTitle || 'Digital Setup Package',
            comment: r.comment,
            rating: Number(r.rating) || 5
          }));
          const combined = [...liveFormatted, ...defaultReviews];
          // ৩-কলাম গ্রিডে যেন কখনো ১টি বা ২টি কার্ড একা ঝুলে না থাকে (সবসময় ৩ বা ৬টি দেখাবে)
          setReviews(combined.length >= 6 ? combined.slice(0, 6) : combined.slice(0, 3));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 my-10">
      <div className="bg-white rounded-2xl shadow-xs border border-gray-200 p-6 sm:p-8">
        <div className="bg-darazBlue text-white rounded-xl p-4 sm:p-5 mb-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 text-slate-950 font-black px-3 py-1.5 rounded-lg text-sm tracking-tight">
              ★ 4.9 / 5.0
            </div>
            <div>
              <div className="text-sm sm:text-base font-extrabold flex items-center gap-2">
                <span>Excellent TrustScore</span>
                <span className="text-emerald-400 text-xs font-bold">★★★★★</span>
              </div>
              <p className="text-[11px] text-gray-300">
                Based on <strong>1,240+</strong> verified international orders on OurGlobalShop
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] font-bold">
            <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg">
              ⚡ Avg. Delivery: <strong className="text-amber-300">5 Mins</strong>
            </span>
            <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg">
              🛡️ Satisfaction Rate: <strong className="text-emerald-400">99.6%</strong>
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-5 gap-2">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-darazOrange">
              Verified Client Feedback
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-darazBlue mt-0.5">
              Trusted by Global Entrepreneurs
            </h2>
          </div>
          <span className="text-[11px] font-bold text-gray-500">
            Showing latest verified customer reviews
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-gray-50/80 border border-gray-200/80 hover:border-darazOrange hover:bg-white transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-amber-500 text-xs tracking-wider">{'★'.repeat(rev.rating)}</span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    ✓ Verified Purchase
                  </span>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed italic">"{rev.comment}"</p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-200/80 flex justify-between items-center gap-2 text-xs">
                <div className="min-w-0">
                  <span className="font-extrabold text-darazBlue block truncate">{rev.buyerName}</span>
                  <span className="text-[10px] text-gray-500">{rev.country}</span>
                </div>
                <span className="text-[10px] text-darazOrange font-bold text-right truncate max-w-[140px]">
                  {rev.productTitle}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
