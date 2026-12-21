import React from "react";
import ProductCardBanner from "./ProductCardBanner";

// দশমিকের পরের বাড়তি .00 বাদ দিয়ে সব কার্ড সমান ও নিখুঁত রাখার প্রোডাক্ট কার্ড
export default function ProductCard({
  item,
  index,
  onSelectProduct,
  onQuickAddCart,
  isWishlisted,
  onToggleWishlist,
}) {
  const price = Number(item.price);
  const oldPrice = Number(item.oldPrice);
  const savedAmount = Math.max(0, Math.round((oldPrice - price) * 100) / 100);
  const discountPct = Math.round((savedAmount / oldPrice) * 100);

  return (
    <div
      onClick={() => onSelectProduct && onSelectProduct(item)}
      style={{ animationDelay: `${index * 60}ms` }}
      className="animate-fade-up bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-xl hover:border-indigo-300 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
    >
      <ProductCardBanner
        item={item}
        discountPct={discountPct}
        isWishlisted={isWishlisted}
        onToggleWishlist={onToggleWishlist}
      />

      <div className="p-4 xl:p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-sm xl:text-base font-extrabold text-gray-900 group-hover:text-indigo-600 transition-colors leading-snug line-clamp-2">
            {item.title}
          </h3>
          <div className="flex items-center justify-between text-xs font-semibold my-2">
            <span className="text-amber-500">
              ★★★★★ <strong className="text-gray-800">{item.rating}</strong> (
              {item.reviews})
            </span>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full shrink-0">
              ● Ready
            </span>
          </div>
          <ul className="text-xs text-gray-600 space-y-1.5 mt-2.5 pt-2.5 border-t border-gray-100">
            <li className="flex items-center gap-2">
              <span className="text-emerald-600 font-black">✓</span>
              <span className="truncate">{item.delivery}</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-emerald-600 font-black">✓</span>
              <span className="truncate">{item.warranty}</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-emerald-600 font-black">✓</span>
              <span className="truncate">24/7 Post-Delivery Live Support</span>
            </li>
          </ul>
        </div>

        {/* নিচের প্রাইস (.00 ছাড়া) ও ১-লাইনের বাটন সারি */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-baseline gap-1.5 whitespace-nowrap">
              <span className="text-lg xl:text-xl font-black text-darazOrange">
                ${price}
              </span>
              <span className="text-[11px] text-gray-400 line-through">
                ${oldPrice}
              </span>
            </div>
            {savedAmount > 0 && (
              <span className="text-[10px] font-bold text-emerald-600 block whitespace-nowrap">
                Save ${savedAmount}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {onQuickAddCart && (
              <button
                type="button"
                title="Add to Cart"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickAddCart(item);
                }}
                className="p-2 rounded-lg bg-gray-100 hover:bg-indigo-100 text-gray-700 text-xs font-bold cursor-pointer shrink-0"
              >
                🛒
              </button>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectProduct && onSelectProduct(item);
              }}
              className="btn-shine bg-darazBlue group-hover:bg-indigo-600 text-white text-[11px] xl:text-xs font-bold px-3 py-2 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
            >
              Buy Now ➔
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
