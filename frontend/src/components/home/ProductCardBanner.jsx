import React from 'react';

// কার্ডের উপরের ছবি/ব্যাজ এবং ডান কোণায় Wishlist (❤️) বাটন
export default function ProductCardBanner({ item, discountPct, isWishlisted, onToggleWishlist }) {
  return (
    <div className="relative">
      {item.images && item.images.length > 0 ? (
        <div className="relative h-44 bg-gray-100 overflow-hidden">
          <img
            src={item.images[0]}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <span className="absolute top-3 left-3 bg-black/65 text-white text-[11px] font-bold px-2.5 py-1 rounded-md">
            {item.category}
          </span>
          <span className="absolute bottom-3 left-3 bg-darazOrange text-white text-[11px] font-extrabold px-2 py-0.5 rounded shadow">
            -{discountPct}% OFF
          </span>
        </div>
      ) : (
        <div className={`${item.badgeColor || 'bg-darazBlue'} p-5 text-white relative flex flex-col justify-between h-40 overflow-hidden`}>
          <div className="flex justify-between items-start z-10 pr-8">
            <span className="bg-black/25 text-white text-[11px] font-bold px-2.5 py-1 rounded-md">
              {item.category} Service
            </span>
            <span className="bg-darazOrange text-white text-[11px] font-extrabold px-2 py-0.5 rounded shadow">
              -{discountPct}% OFF
            </span>
          </div>
          <div className="text-3xl font-black tracking-wider opacity-95 group-hover:scale-105 transition-transform duration-300 origin-left z-10">
            {item.badgeText || item.category.toUpperCase()}
          </div>
          <div className="text-[11px] text-white/90 font-semibold z-10 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>KYC & Phone Verified • Instant Access</span>
          </div>
        </div>
      )}

      {/* ডান কোণার ভাসমান Wishlist (❤️) বাটন */}
      {onToggleWishlist && (
        <button
          type="button"
          title={isWishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(item.id);
          }}
          className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white shadow-md flex items-center justify-center text-sm cursor-pointer transition-transform hover:scale-110"
        >
          {isWishlisted ? '❤️' : '🤍'}
        </button>
      )}
    </div>
  );
}
