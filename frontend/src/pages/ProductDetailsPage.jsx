import React, { useState } from "react";
import ProductDetailsTabs from "../components/product/ProductDetailsTabs";
import { useContactLinks } from "../hooks/useContactLinks";

// ১ নম্বর ছবির মতো মডার্ন ও ক্লিন Product Details Page
export default function ProductDetailsPage({
  product,
  relatedProducts = [],
  onBack,
  onAddToCart,
  onProceedCheckout,
  onSelectRelated,
}) {
  const [selectedSlide, setSelectedSlide] = useState(0);
  const [accountTier, setAccountTier] = useState("USA Verified");
  const [quantity, setQuantity] = useState(1);
  const { getWhatsAppUrl } = useContactLinks();

  if (!product) return null;

  // বাম পাশের ৪টি ইন্টার‍্যাক্টিভ থাম্বনেইল কার্ডের ডাটা
  const previewSlides = [
    {
      label: "Account Badge",
      title: product.badgeText || product.category.toUpperCase(),
      sub: "100% KYC & Phone Verified • Ready to Use",
    },
    {
      label: "KYC Proof",
      title: "ID + SSN VERIFIED",
      sub: "Government ID & Residential Address Approved",
    },
    {
      label: "Bank / Card",
      title: "BANK & VCC LINKED",
      sub: "Verified Checking & Virtual Card Active",
    },
    {
      label: "Security Pack",
      title: "2FA + CLEAN IP",
      sub: "Full Email Access & Safe Login Guide Included",
    },
  ];

  const tiers =
    product.tiers && product.tiers.length > 0
      ? product.tiers
      : ["USA Verified", "UK / EU Verified", "Aged Business"];
  const totalPrice = product.price * quantity;

  return (
    <section className="max-w-7xl mx-auto px-4 my-6 animate-fade-up">
      {/* ছবির মতো ক্লিন Breadcrumb বার (Home / Category / Product Title) */}
      <div className="flex items-center justify-between text-xs text-gray-500 mb-5">
        <div className="flex items-center gap-2 truncate">
          <button
            onClick={onBack}
            className="hover:text-indigo-600 font-semibold cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <span className="hover:text-indigo-600 font-semibold">
            {product.category}
          </span>
          <span>/</span>
          <span className="text-gray-900 font-bold truncate">
            {product.title}
          </span>
        </div>
        <button
          onClick={onBack}
          className="text-indigo-600 hover:underline font-bold cursor-pointer shrink-0 ml-2"
        >
          ← Back to Store
        </button>
      </div>

      {/* মেইন ২-কলাম প্রোডাক্ট শোকেস কার্ড */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* বাম কলাম: আপলোড করা ছবি অথবা ডিফল্ট প্রিভিউ কার্ড */}
        <div className="lg:col-span-5 space-y-3">
          {product.images && product.images.length > 0 ? (
            <>
              <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-gray-50 h-[290px] shadow-sm">
                <img
                  src={product.images[selectedSlide] || product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 right-3 bg-darazOrange text-white text-xs font-extrabold px-2.5 py-1 rounded-full">
                  -
                  {Math.round(
                    ((product.oldPrice - product.price) / product.oldPrice) *
                      100,
                  )}
                  % OFF
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {product.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedSlide(idx)}
                    className={`h-16 rounded-xl border overflow-hidden cursor-pointer ${
                      selectedSlide === idx
                        ? "border-indigo-600 ring-2 ring-indigo-600"
                        : "border-gray-200"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div
                className={`${product.badgeColor || "bg-darazBlue"} rounded-2xl p-8 text-white flex flex-col justify-between min-h-[290px] shadow-sm transition-all`}
              >
                <div className="flex justify-between items-center">
                  <span className="bg-black/25 backdrop-blur-sm text-xs font-bold px-3 py-1 rounded-full">
                    {previewSlides[selectedSlide].label}
                  </span>
                  <span className="bg-darazOrange text-white text-xs font-extrabold px-2.5 py-1 rounded-full">
                    -
                    {Math.round(
                      ((product.oldPrice - product.price) / product.oldPrice) *
                        100,
                    )}
                    % OFF
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl font-black tracking-wider my-6">
                  {previewSlides[selectedSlide].title}
                </div>
                <div className="text-xs text-white/90 font-medium">
                  ✓ {previewSlides[selectedSlide].sub}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2.5">
                {previewSlides.map((slide, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedSlide(idx)}
                    className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedSlide === idx
                        ? "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600"
                        : "border-gray-200 bg-gray-50 hover:bg-gray-100"
                    }`}
                  >
                    <div className="text-[10px] font-extrabold text-gray-800 truncate">
                      {slide.label}
                    </div>
                    <div className="text-[9px] text-gray-400 mt-0.5">
                      Preview 0{idx + 1}
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* ডান কলাম: টাইটেল, প্রাইস, অপশন সিলেক্টর এবং Buy Now বাটন (৭ কলাম) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">
              {product.category} VERIFIED SERVICE
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1 leading-snug">
              {product.title}
            </h1>

            {/* রেটিং ও রিভিউ */}
            <div className="flex items-center gap-2 text-xs font-semibold mt-2">
              <span className="text-yellow-500">★★★★★</span>
              <span className="text-gray-900 font-bold">{product.rating}</span>
              <span className="text-gray-400">
                ({product.reviews} verified reviews)
              </span>
            </div>

            {/* প্রাইস ও In Stock ব্যাজ */}
            <div className="flex items-center gap-3 mt-4">
              <span className="text-3xl font-black text-gray-900">
                ${totalPrice.toFixed(2)}
              </span>
              <span className="text-sm text-gray-400 line-through">
                ${(product.oldPrice * quantity).toFixed(2)}
              </span>
              <span className="bg-emerald-100 text-emerald-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                In Stock
              </span>
            </div>

            <p className="text-xs sm:text-sm text-gray-500 mt-3 leading-relaxed">
              Fully verified account with clean residential setup, phone &
              document approval, and full recovery email access. Ready for
              instant global use.
            </p>

            {/* ছবির Color সিলেক্টরের আদলে Region / Tier সিলেক্টর */}
            <div className="mt-5 pt-4 border-t border-gray-100">
              <span className="text-xs font-bold text-gray-700 block mb-2">
                Account Region / Tier:{" "}
                <strong className="text-gray-900">{accountTier}</strong>
              </span>
              <div className="flex flex-wrap gap-2">
                {tiers.map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setAccountTier(tier)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      accountTier === tier
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : "border-gray-200 bg-white text-gray-700 hover:border-gray-400"
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quantity + Order via Support + Buy Now বাটন সারি */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              {/* Quantity Counter */}
              <div className="flex items-center border border-gray-300 rounded-lg bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3.5 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-100 cursor-pointer"
                >
                  −
                </button>
                <span className="px-4 py-2.5 text-xs font-extrabold text-gray-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3.5 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-100 cursor-pointer"
                >
                  +
                </button>
              </div>
              {/* Add to Cart বাটন */}
              <button
                type="button"
                onClick={() =>
                  onAddToCart &&
                  onAddToCart({
                    ...product,
                    title: `${product.title} (${accountTier} x${quantity})`,
                    price: totalPrice,
                  })
                }
                className="bg-gray-900 hover:bg-gray-800 text-white font-extrabold py-3 px-5 rounded-lg shadow-sm text-xs sm:text-sm cursor-pointer transition-colors"
              >
                🛒 Add to Cart
              </button>

              {/* Buy Now (Primary Indigo Button) */}
              <button
                onClick={() =>
                  onProceedCheckout({
                    ...product,
                    title: `${product.title} (${accountTier} x${quantity})`,
                    price: totalPrice,
                  })
                }
                className="flex-1 min-w-[160px] bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-3 px-6 rounded-lg shadow-sm text-xs sm:text-sm cursor-pointer transition-colors"
              >
                ⚡ Buy Now (${totalPrice.toFixed(2)})
              </button>

              {/* WhatsApp Direct Inquiry (Secondary White Button) */}
              {/* WhatsApp Direct Inquiry (ডায়নামিক লিংকসহ ফিক্সড) */}
              <a
                href={getWhatsAppUrl(`Hi OGS! I want to order ${product.title} (${accountTier} x${quantity})`)}
                target="_blank"
                rel="noreferrer"
                className="border border-gray-300 hover:bg-gray-50 text-gray-800 font-bold py-3 px-5 rounded-lg text-xs sm:text-sm text-center transition-colors"
              >
                💬 Ask Live Agent
              </a>

            </div>

            {/* ছবির নিচের ৩টি ট্রাস্ট ব্যাজ */}
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-100 text-[11px] text-gray-500 font-semibold">
              <div className="flex items-center gap-1.5">
                ⚡ <span>Instant Dispatch</span>
              </div>
              <div className="flex items-center gap-1.5">
                🛡️ <span>{product.warranty}</span>
              </div>
              <div className="flex items-center gap-1.5">
                🎧 <span>24/7 Live Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* নিচের Description, Specifications ও Reviews ট্যাব */}
      <ProductDetailsTabs product={product} />
      {/* নিচের Related Accounts কার্ডগুলোর যেকোনো জায়গায় ক্লিক করলে ডিটেইলস পেজ খুলবে */}
      {relatedProducts.length > 0 && (
        <div className="mt-8">
          <h3 className="text-base font-extrabold text-gray-900 mb-4">
            Related Verified Accounts
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedProducts.slice(0, 3).map((rel) => (
              <div
                key={rel.id}
                onClick={() => onSelectRelated && onSelectRelated(rel)}
                className="bg-white p-4 rounded-xl border border-gray-200 hover:border-indigo-600 hover:shadow-md cursor-pointer transition-all flex justify-between items-center group"
              >
                <div className="min-w-0 pr-2">
                  <span className="text-[10px] font-extrabold uppercase text-indigo-600">
                    {rel.category}
                  </span>
                  <h4 className="text-xs font-bold text-gray-900 group-hover:text-indigo-600 truncate mt-0.5">
                    {rel.title}
                  </h4>
                  <span className="text-sm font-black text-gray-900 mt-1 block">
                    ${rel.price.toFixed(2)}
                  </span>
                </div>
                <span className="text-xs font-bold text-indigo-600 shrink-0">
                  View ➔
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
