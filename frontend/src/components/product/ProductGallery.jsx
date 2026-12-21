import React, { useState } from "react";

export default function ProductGallery({ product }) {
  const [selectedSlide, setSelectedSlide] = useState(0);

  const previewSlides = [
    {
      label: "Setup Guide",
      title: product.badgeText || product.category.toUpperCase(),
      sub: "Complete Merchant Setup & Compliance Blueprint",
    },
    {
      label: "Compliance",
      title: "KYC & TAX GUIDE",
      sub: "Step-by-Step Verification & Documentation Checklist",
    },
    {
      label: "Integration",
      title: "API & WEBHOOKS",
      sub: "Checkout SDK, Multi-Currency & Payout Config",
    },
    {
      label: "Support Pack",
      title: "24/7 ONBOARDING",
      sub: "Priority Technical Assistance & 14-Day Guarantee",
    },
  ];

  const discountPct =
    product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;

  if (product.images && product.images.length > 0) {
    return (
      <div className="lg:col-span-5 space-y-2.5">
        <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-gray-50 h-[215px] shadow-xs">
          <img src={product.images[selectedSlide] || product.images[0]} alt={product.title} className="w-full h-full object-cover" />
          {discountPct > 0 && (
            <span className="absolute top-2.5 right-2.5 bg-darazOrange text-white text-[11px] font-extrabold px-2 py-0.5 rounded-full">
              -{discountPct}% OFF
            </span>
          )}
        </div>
        <div className="grid grid-cols-4 gap-2">
          {product.images.map((imgUrl, idx) => (
            <button key={idx} onClick={() => setSelectedSlide(idx)} className={`h-13 rounded-lg border overflow-hidden cursor-pointer ${selectedSlide === idx ? "border-indigo-600 ring-2 ring-indigo-600" : "border-gray-200"}`}>
              <img src={imgUrl} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="lg:col-span-5 space-y-2.5">
      <div className={`${product.badgeColor || "bg-darazBlue"} rounded-xl p-5 text-white flex flex-col justify-between min-h-[215px] shadow-xs transition-all`}>
        <div className="flex justify-between items-center">
          <span className="bg-black/25 backdrop-blur-sm text-[11px] font-bold px-2.5 py-0.5 rounded-full">
            {previewSlides[selectedSlide].label}
          </span>
          {discountPct > 0 && (
            <span className="bg-darazOrange text-white text-[11px] font-extrabold px-2 py-0.5 rounded-full">
              -{discountPct}% OFF
            </span>
          )}
        </div>
        <div className="text-2xl sm:text-3xl font-black tracking-wider my-3">
          {previewSlides[selectedSlide].title}
        </div>
        <div className="text-[11px] text-white/90 font-medium">
          ✓ {previewSlides[selectedSlide].sub}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {previewSlides.map((slide, idx) => (
          <button key={idx} onClick={() => setSelectedSlide(idx)} className={`p-2 rounded-lg border text-center transition-all cursor-pointer ${selectedSlide === idx ? "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600" : "border-gray-200 bg-gray-50 hover:bg-gray-100"}`}>
            <div className="text-[10px] font-extrabold text-gray-800 truncate">{slide.label}</div>
            <div className="text-[9px] text-gray-400">0{idx + 1}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
