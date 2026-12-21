import React from 'react';
import { useStore } from '../../context/StoreContext';

// মাল্টি-কারেন্সি formatPrice ও Paddle-কমপ্লায়েন্ট টেক্সটসহ প্রফেশনাল কার্ট ড্রয়ার
export default function CartDrawer({ isOpen, cartItems, onClose, onUpdateQty, onRemoveItem, onCheckoutCart }) {
  const { formatPrice } = useStore();

  if (!isOpen) return null;

  const totalCount = cartItems.reduce((sum, item) => sum + (item.qty || 1), 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + Number(item.price) * (item.qty || 1), 0);

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs px-4 pt-20 pb-6">
      <div className="max-w-7xl mx-auto flex justify-end">
        <div
          onClick={(e) => e.stopPropagation()}
          className="bg-white w-full max-w-sm max-h-[78vh] rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col animate-fade-up"
        >
          {/* উপরের হেডার */}
          <div className="bg-darazBlue text-white px-4 py-3.5 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-base">🛒</span>
              <h3 className="font-extrabold text-xs sm:text-sm">Shopping Cart ({totalCount})</h3>
            </div>
            <button onClick={onClose} className="bg-white/10 hover:bg-white/20 w-7 h-7 rounded-full text-xs font-bold cursor-pointer">
              ✕
            </button>
          </div>

          {/* কার্ট আইটেম লিস্ট */}
          <div className="overflow-y-auto p-4 space-y-2.5 text-xs">
            {cartItems.length === 0 ? (
              <div className="text-center py-10 space-y-1.5">
                <div className="text-3xl">🛍️</div>
                <p className="font-bold text-gray-800 text-xs">Your cart is empty</p>
                <p className="text-[11px] text-gray-400">Add digital setup packages to checkout quickly.</p>
              </div>
            ) : (
              cartItems.map((item, idx) => {
                const qty = item.qty || 1;
                return (
                  <div key={idx} className="p-3 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-gray-900 truncate text-xs">{item.title}</h4>
                      <span className="text-xs font-black text-darazOrange">
                        {formatPrice(Number(item.price) * qty)}
                      </span>
                    </div>

                    {/* (− 1 +) কোয়ান্টিটি কন্ট্রোল */}
                    <div className="flex items-center border border-gray-300 rounded-lg bg-white shrink-0">
                      <button type="button" onClick={() => onUpdateQty(idx, -1)} className="px-2 py-1 font-bold text-gray-600 hover:bg-gray-100 cursor-pointer">
                        −
                      </button>
                      <span className="px-2 py-1 font-extrabold text-gray-900">{qty}</span>
                      <button type="button" onClick={() => onUpdateQty(idx, 1)} className="px-2 py-1 font-bold text-gray-600 hover:bg-gray-100 cursor-pointer">
                        +
                      </button>
                    </div>

                    <button onClick={() => onRemoveItem(idx)} className="text-red-500 hover:bg-red-50 font-bold px-1.5 py-1 rounded cursor-pointer shrink-0">
                      ✕
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* নিচের টোটাল ও চেকআউট বাটন */}
          {cartItems.length > 0 && (
            <div className="p-4 border-t border-gray-200 bg-gray-50 space-y-2.5 shrink-0">
              <div className="flex justify-between items-center text-xs font-bold text-gray-600">
                <span>Subtotal ({totalCount} items)</span>
                <span className="text-base font-black text-gray-900">{formatPrice(totalAmount)}</span>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onCheckoutCart({
                    id: 'cart-bundle-' + Date.now(),
                    category: 'Bundle',
                    title: cartItems.map((i) => `${i.title} (x${i.qty || 1})`).join(' + '),
                    price: totalAmount,
                    warranty: '14-Day Money-Back Guarantee'
                  });
                }}
                className="btn-shine w-full bg-darazOrange hover:bg-orange-600 text-white font-extrabold py-2.5 rounded-xl shadow-sm cursor-pointer text-xs"
              >
                Checkout Now ({formatPrice(totalAmount)}) ➔
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
