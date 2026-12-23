import React from 'react';
import { useStore } from '../../context/StoreContext';

// বায়ার ড্যাশবোর্ডের ভেতর সেভ করা Wishlist প্রোডাক্ট দেখার ও কেনার ট্যাব
export default function BuyerWishlistTab() {
  const { products, wishlist, toggleWishlist, formatPrice, setActiveProduct, navigateTo, setCheckoutProduct } = useStore();

  const savedItems = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-5 text-xs">
      <div className="border-b pb-3 mb-4 flex justify-between items-center">
        <div>
          <h3 className="text-base font-extrabold text-gray-900">Saved Wishlist ({savedItems.length})</h3>
          <p className="text-[11px] text-gray-400">Your bookmarked digital setup packages for quick checkout</p>
        </div>
      </div>

      {savedItems.length === 0 ? (
        <div className="py-10 text-center text-gray-400 space-y-2">
          <div className="text-3xl">🤍</div>
          <p>You haven't saved any solutions yet. Click the ❤️ icon on any card to bookmark it!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {savedItems.map((item) => (
            <div key={item.id} className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/70 flex flex-col justify-between gap-3">
              <div className="flex justify-between items-start gap-2">
                <div className="min-w-0">
                  <span className="text-[10px] font-extrabold uppercase text-indigo-600">{item.category}</span>
                  <h4
                    onClick={() => {
                      setActiveProduct(item);
                      navigateTo('details');
                    }}
                    className="font-bold text-gray-900 hover:text-indigo-600 cursor-pointer line-clamp-1 mt-0.5"
                  >
                    {item.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => toggleWishlist(item.id)}
                  title="Remove from Wishlist"
                  className="text-rose-500 hover:bg-rose-100 px-2 py-1 rounded font-bold cursor-pointer shrink-0"
                >
                  ✕
                </button>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-200/80">
                <span className="text-sm font-black text-gray-900">{formatPrice(item.price)}</span>
                <button
                  type="button"
                  onClick={() => setCheckoutProduct(item)}
                  className="bg-darazOrange hover:bg-orange-600 text-white font-bold px-3.5 py-1.5 rounded-lg cursor-pointer"
                >
                  ⚡ Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
