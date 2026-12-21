import React, { useState, useEffect } from 'react';

// অ্যাডমিনের আপলোড করা ৪টি প্রিভিউ ছবি (Main, KYC, Bank/Card, Security) দেখানোর গ্যালারি
export default function ProductGallery({ product }) {
  const [activeSlide, setActiveSlide] = useState(0);

  // প্রোডাক্ট পরিবর্তন হলে প্রথম স্লাইডে ফিরে যাবে
  useEffect(() => {
    setActiveSlide(0);
  }, [product?.id]);

  const discountPct = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
  const uploadedImages = product.images || [];

  const slides = [
    { label: 'Account Badge', sub: 'Preview 01', headline: product.badgeText || product.category.toUpperCase(), img: uploadedImages[0] },
    { label: 'KYC Proof', sub: 'Preview 02', headline: 'ID & PHONE VERIFIED', img: uploadedImages[1] },
    { label: 'Bank / Card', sub: 'Preview 03', headline: 'BANK & VCC LINKED', img: uploadedImages[2] },
    { label: 'Security Pack', sub: 'Preview 04', headline: '2FA + CLEAN IP', img: uploadedImages[3] }
  ];

  const currentSlide = slides[activeSlide] || slides[0];

  return (
    <div className="space-y-3">
      {/* উপরের বড় প্রিভিউ বক্স */}
      {currentSlide.img ? (
        <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 shadow-inner">
          <img src={currentSlide.img} alt={currentSlide.label} className="w-full h-full object-cover" />
          <span className="absolute top-4 left-4 bg-black/65 text-white text-xs font-bold px-3 py-1 rounded-md">
            {currentSlide.label}
          </span>
          <span className="absolute top-4 right-4 bg-darazOrange text-white text-xs font-extrabold px-3 py-1 rounded-md shadow">
            -{discountPct}% OFF
          </span>
        </div>
      ) : (
        <div className={`${product.badgeColor || 'bg-darazBlue'} rounded-2xl p-6 sm:p-8 text-white h-72 sm:h-80 flex flex-col justify-between relative overflow-hidden shadow-inner`}>
          <div className="flex justify-between items-center z-10">
            <span className="bg-black/25 backdrop-blur-xs text-xs font-bold px-3 py-1 rounded-md">
              {currentSlide.label}
            </span>
            <span className="bg-darazOrange text-white text-xs font-extrabold px-3 py-1 rounded-md shadow">
              -{discountPct}% OFF
            </span>
          </div>

          <div className="my-auto z-10">
            <div className="text-3xl sm:text-4xl font-black tracking-wider">{currentSlide.headline}</div>
            <p className="text-xs text-white/80 mt-2">Verified by OurGlobalService Quality Assurance Team</p>
          </div>

          <div className="text-xs text-white/90 font-semibold z-10">
            ✓ Full Email Access & Safe Login Guide Included
          </div>
        </div>
      )}

      {/* নিচের ৪টি ক্লিকযোগ্য থাম্বনেইল কার্ড */}
      <div className="grid grid-cols-4 gap-2.5">
        {slides.map((s, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveSlide(idx)}
            className={`p-2 rounded-xl border text-center transition-all cursor-pointer overflow-hidden ${
              activeSlide === idx ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600' : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
            }`}
          >
            {s.img ? (
              <img src={s.img} alt={s.label} className="w-full h-10 object-cover rounded-md mb-1" />
            ) : null}
            <div className="text-[11px] font-extrabold text-gray-800 truncate">{s.label}</div>
            <div className="text-[9px] text-gray-400">{s.sub}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
