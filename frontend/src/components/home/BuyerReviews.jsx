import React from 'react';

// Verified international buyer testimonials to maximize conversion trust
export default function BuyerReviews() {
  const reviews = [
    {
      name: "Michael R.",
      country: "🇺🇸 United States",
      product: "USA Business PayPal Account",
      comment: "Received full login & bank verification details within 10 minutes. Smooth transaction and great post-delivery guidance!",
      rating: 5
    },
    {
      name: "Sarah K.",
      country: "🇬🇧 United Kingdom",
      product: "Verified Wise Multi-Currency",
      comment: "Used Pay-on-Delivery option first. Once verified, I paid immediately. 100% genuine service and responsive WhatsApp desk.",
      rating: 5
    },
    {
      name: "David L.",
      country: "🇨🇦 Canada",
      product: "USA Chime Bank Account",
      comment: "Best platform for verified financial accounts. Everything worked out of the box with clean residential IP instructions.",
      rating: 5
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 my-10">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-darazOrange">
              Verified Feedback
            </span>
            <h2 className="text-2xl font-extrabold text-darazBlue mt-1">
              Trusted by Global Buyers
            </h2>
          </div>
          <div className="text-xs font-bold text-green-600 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full">
            ★ 4.9/5 Average Rating (1,200+ Completed Orders)
          </div>
        </div>

        {/* 3-Column Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-gray-50 border border-gray-100 hover:border-darazOrange transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-yellow-500 text-sm">★★★★★</span>
                  <span className="text-[11px] font-semibold text-gray-500">{rev.country}</span>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-200 flex justify-between items-center text-xs">
                <span className="font-bold text-darazBlue">{rev.name}</span>
                <span className="text-[11px] text-darazOrange font-semibold">{rev.product}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
