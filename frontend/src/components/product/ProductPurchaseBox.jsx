import React, { useState } from "react";
import { useContactLinks } from "../../hooks/useContactLinks";
import { useStore } from "../../context/StoreContext";
import UrgencyTrustBox from "./UrgencyTrustBox";

// UrgencyTrustBox, Live You Save Calculator, Priority Setup Add-on (+$15) ও বাল্ক ডিসকাউন্টসহ পারচেজ বক্স
export default function ProductPurchaseBox({ product, onAddToCart, onProceedCheckout }) {
  const [accountTier, setAccountTier] = useState("USA Verified");
  const [quantity, setQuantity] = useState(1);
  const [priorityAddon, setPriorityAddon] = useState(false);
  const { getWhatsAppUrl } = useContactLinks();
  const { formatPrice } = useStore();

  const tiers =
    product.tiers && product.tiers.length > 0
      ? product.tiers
      : ["USA Verified", "UK / EU Verified", "Global Enterprise"];

  const stockCount = product.stock !== undefined ? Number(product.stock) : 7;
  const bulkDiscountRate = quantity >= 5 ? 0.15 : quantity >= 3 ? 0.1 : 0;
  const rawSubtotal = Number(product.price) * quantity;
  const bulkSavedAmount = Number((rawSubtotal * bulkDiscountRate).toFixed(2));
  const addonCost = priorityAddon ? 15 : 0;
  const finalTotalUsd = Number((rawSubtotal - bulkSavedAmount + addonCost).toFixed(2));

  const totalRegularPrice = Number(product.oldPrice || product.price) * quantity + addonCost;
  const totalYouSave = Math.max(0, Number((totalRegularPrice - finalTotalUsd).toFixed(2)));

  const buildOrderPayload = () => {
    const bulkTag =
      bulkDiscountRate > 0 ? ` • ${Math.round(bulkDiscountRate * 100)}% Bulk OFF` : "";
    const addonTag = priorityAddon ? " + Priority Live Setup" : "";
    return {
      ...product,
      title: `${product.title} (${accountTier} x${quantity}${bulkTag}${addonTag})`,
      price: finalTotalUsd,
    };
  };

  return (
    <div className="lg:col-span-7 flex flex-col justify-between space-y-3">
      <div>
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">
          {product.category} VERIFIED SOLUTION
        </span>
        <h1 className="text-lg sm:text-xl font-black text-gray-900 mt-0.5 leading-snug">
          {product.title}
        </h1>

        <div className="flex flex-wrap items-center gap-2.5 mt-1.5">
          <span className="text-2xl font-black text-gray-900">{formatPrice(finalTotalUsd)}</span>
          {totalRegularPrice > finalTotalUsd && (
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(totalRegularPrice)}
            </span>
          )}
          <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
            ● {stockCount > 0 ? `${stockCount} Available` : "Out of Stock"}
          </span>
          <span className="text-[11px] font-semibold text-gray-500">
            <span className="text-yellow-500">★★★★★</span> {product.rating} ({product.reviews})
          </span>
          {totalYouSave > 0 && (
            <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
              💰 You Save {formatPrice(totalYouSave)}
            </span>
          )}
        </div>

        {/* Region / Tier সিলেক্টর */}
        <div className="mt-3 pt-2.5 border-t border-gray-100 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold text-gray-700 mr-1">Edition:</span>
          {tiers.map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setAccountTier(tier)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                accountTier === tier
                  ? "border-indigo-600 bg-indigo-600 text-white"
                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-400"
              }`}
            >
              {tier}
            </button>
          ))}
        </div>

        {/* কুইক বাল্ক প্যাকেজ সিলেক্টর */}
        <div className="mt-2.5 pt-2.5 border-t border-gray-100 grid grid-cols-3 gap-2">
          {[
            { qty: 1, label: "1 License", badge: "Standard" },
            { qty: 3, label: "3 Licenses", badge: "Save 10%" },
            { qty: 5, label: "5 Licenses", badge: "Save 15%" },
          ].map((pack) => (
            <button
              key={pack.qty}
              type="button"
              onClick={() => setQuantity(pack.qty)}
              className={`px-2.5 py-1.5 rounded-lg border text-left transition-all cursor-pointer flex justify-between items-center ${
                quantity === pack.qty
                  ? "border-darazOrange bg-orange-50/70 ring-1 ring-darazOrange"
                  : "border-gray-200 hover:border-gray-300 bg-gray-50/50"
              }`}
            >
              <span className="text-[11px] font-extrabold text-gray-900">{pack.label}</span>
              <span className="text-[10px] font-bold text-darazOrange">{pack.badge}</span>
            </button>
          ))}
        </div>

        {/* Priority 1-on-1 Live Setup Add-on বক্স */}
        <label className={`mt-2.5 p-2.5 rounded-xl border flex items-center justify-between gap-2 cursor-pointer transition-all text-xs ${priorityAddon ? 'border-indigo-600 bg-indigo-50/60' : 'border-gray-200 bg-gray-50/60 hover:bg-gray-50'}`}>
          <div className="flex items-center gap-2.5">
            <input
              type="checkbox"
              checked={priorityAddon}
              onChange={(e) => setPriorityAddon(e.target.checked)}
              className="rounded border-gray-300 text-indigo-600 cursor-pointer"
            />
            <div>
              <span className="font-extrabold text-gray-900 block">
                ⚡ Add 1-on-1 Priority Live Setup & Onboarding
              </span>
              <span className="text-[10px] text-gray-500">
                Dedicated specialist configures everything with you via Zoom / AnyDesk
              </span>
            </div>
          </div>
          <span className="font-black text-indigo-600 shrink-0">+{formatPrice(15)}</span>
        </label>
      </div>

      {/* লাইভ ভিউয়ার কাউন্টার, কাউন্টডাউন টাইমার ও স্টক স্কার্সিটি বার */}
      <UrgencyTrustBox stockCount={stockCount} />

      {/* Quantity + Add to Cart + Buy Now + Support বাটন সারি */}
      <div className="space-y-2.5 pt-2 border-t border-gray-100">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center border border-gray-300 rounded-lg bg-white">
            <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-2.5 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 cursor-pointer">−</button>
            <span className="px-3 py-2 text-xs font-extrabold text-gray-900">{quantity}</span>
            <button type="button" onClick={() => setQuantity(quantity + 1)} className="px-2.5 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 cursor-pointer">+</button>
          </div>

          <button type="button" onClick={() => onAddToCart && onAddToCart(buildOrderPayload())} className="bg-gray-900 hover:bg-gray-800 text-white font-extrabold py-2.5 px-4 rounded-lg text-xs cursor-pointer transition-colors">
            🛒 Add Cart
          </button>

          <button onClick={() => onProceedCheckout(buildOrderPayload())} className="flex-1 min-w-[140px] bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-2.5 px-4 rounded-lg shadow-xs text-xs cursor-pointer transition-colors">
            ⚡ Buy Now ({formatPrice(finalTotalUsd)})
          </button>

          <a href={getWhatsAppUrl(`Hi OGS! I have a question about ${product.title}`)} target="_blank" rel="noreferrer" className="border border-gray-300 hover:bg-gray-50 text-gray-800 font-bold py-2.5 px-3.5 rounded-lg text-xs text-center transition-colors">
            💬 Support
          </a>
        </div>

        <div className="flex flex-wrap justify-between gap-2 pt-2 border-t border-gray-100 text-[10px] text-gray-500 font-semibold">
          <span>⚡ Instant Digital Delivery</span>
          <span>🛡️ {product.warranty}</span>
          <span>🎧 24/7 Live Support</span>
        </div>
      </div>
    </div>
  );
}
