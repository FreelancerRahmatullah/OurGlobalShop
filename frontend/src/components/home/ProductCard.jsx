import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';

// Interactive Mouse Spotlight Glow, ক্লিন ২-বাটন ও সিঙ্গেল-লাইন ব্যাজসহ প্রোডাক্ট কার্ড
export default function ProductCard({
  item, index = 0, isWishlisted = false, onToggleWishlist, onSelectProduct, onQuickAddCart
}) {
  const { formatPrice, setCheckoutProduct } = useStore();
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const discountPct = item.oldPrice > item.price ? Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100) : 0;
  const isPopular = index === 0 || index === 2 || index === 4;
  const stockCount = item.stock !== undefined ? Number(item.stock) : 7;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="relative group bg-white rounded-2xl border border-gray-200/90 shadow-xs hover:-translate-y-1 hover:shadow-xl hover:border-indigo-400 transition-all duration-300 overflow-hidden flex flex-col justify-between"
    >
      {/* মাউসের সাথে ঘোরা প্রিমিয়াম স্পটলাইট আলোর আভা */}
      {spot.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            background: `radial-gradient(240px circle at ${spot.x}px ${spot.y}px, rgba(99, 102, 241, 0.14), transparent 70%)`
          }}
        />
      )}

      {/* উপরের ভিজ্যুয়াল ব্যানার */}
      <div
        onClick={() => onSelectProduct && onSelectProduct(item)}
        className={`relative h-36 ${item.badgeColor || 'bg-darazBlue'} p-4 text-white flex flex-col justify-between cursor-pointer overflow-hidden`}
      >
        {item.images?.[0] && (
          <img
            src={item.images[0]}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-300"
          />
        )}

        <div className="relative z-10 flex justify-between items-center gap-1.5">
          <span className="bg-black/30 backdrop-blur-xs text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full whitespace-nowrap truncate max-w-[115px]">
            {item.category}
          </span>

          <div className="flex items-center gap-1 shrink-0">
            {isPopular && (
              <span className="bg-amber-400 text-slate-950 text-[9px] font-black px-2 py-0.5 rounded-full shadow-xs whitespace-nowrap">
                🔥 POPULAR
              </span>
            )}
            {discountPct > 0 && (
              <span className="bg-darazOrange text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full whitespace-nowrap">
                -{discountPct}%
              </span>
            )}
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onToggleWishlist && onToggleWishlist(item.id); }}
              title={isWishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}
              className="w-7 h-7 rounded-full bg-white/90 hover:bg-white text-xs flex items-center justify-center shadow-xs cursor-pointer transition-transform hover:scale-110 shrink-0"
            >
              {isWishlisted ? '❤️' : '🤍'}
            </button>
          </div>
        </div>

        <div className="relative z-10">
          <div className="text-lg font-black tracking-wide truncate drop-shadow-xs">
            {item.category.toUpperCase()} SETUP
          </div>
          <div className="text-[10px] text-white/90 font-medium truncate">
            ⚡ {item.delivery || 'Instant Digital Delivery'}
          </div>
        </div>
      </div>

      {/* মাঝখানের টাইটেল ও দাম */}
      <div className="relative z-10 p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 mb-1">
            <span className="text-emerald-600">● {stockCount > 0 ? `${stockCount} Available` : 'In Stock'}</span>
            <span className="text-gray-600">
              <span className="text-amber-500">★</span> {item.rating || '4.9'} ({item.reviews || 45})
            </span>
          </div>

          <h3
            onClick={() => onSelectProduct && onSelectProduct(item)}
            title="Click to view full details"
            className="font-extrabold text-gray-900 group-hover:text-indigo-600 text-xs sm:text-sm line-clamp-2 leading-snug cursor-pointer transition-colors"
          >
            {item.title}
          </h3>
        </div>

        <div className="pt-2.5 border-t border-gray-100 space-y-2.5">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-black text-gray-900">{formatPrice(item.price)}</span>
              {item.oldPrice > item.price && (
                <span className="text-[11px] text-gray-400 line-through">{formatPrice(item.oldPrice)}</span>
              )}
            </div>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              🛡️ 14d Refund
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onQuickAddCart && onQuickAddCart(item)}
              className="flex-1 py-2 px-3 rounded-lg border border-gray-300 hover:border-gray-900 bg-gray-50 hover:bg-gray-900 text-gray-800 hover:text-white font-extrabold text-[11px] cursor-pointer transition-colors"
            >
              🛒 Add Cart
            </button>
            <button
              type="button"
              onClick={() => setCheckoutProduct && setCheckoutProduct(item)}
              className="flex-1 py-2 px-3 rounded-lg bg-darazOrange hover:bg-orange-600 text-white font-extrabold text-[11px] shadow-xs cursor-pointer transition-colors"
            >
              ⚡ Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
