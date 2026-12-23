import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';

// কাস্টমার নিজেই ২+ সার্ভিস মিলিয়ে ২০% ডিসকাউন্টে কাস্টম বান্ডেল বানানোর মডাল
export default function BundleBuilderModal({ isOpen, onClose }) {
  const { products, formatPrice, setCheckoutProduct, notify } = useStore();
  const [selectedIds, setSelectedIds] = useState([]);

  if (!isOpen) return null;

  const toggleItem = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const chosenProducts = products.filter((p) => selectedIds.includes(p.id));
  const rawTotal = chosenProducts.reduce((sum, p) => sum + Number(p.price || 0), 0);
  const hasDiscount = chosenProducts.length >= 2;
  const finalBundlePrice = hasDiscount ? Number((rawTotal * 0.8).toFixed(2)) : rawTotal;
  const savedAmount = Number((rawTotal - finalBundlePrice).toFixed(2));

  const handleCheckoutBundle = () => {
    if (chosenProducts.length < 2) {
      return notify('Select at least 2 solutions to unlock the 20% Bundle Discount!', 'warning');
    }
    onClose();
    setCheckoutProduct({
      id: 'custom-bundle-' + Date.now(),
      category: 'Custom Bundle',
      title: `Custom 20% OFF Bundle: ${chosenProducts.map((p) => p.category).join(' + ')} (${chosenProducts.length} Solutions)`,
      price: finalBundlePrice,
      warranty: '14-Day Money-Back Guarantee'
    });
  };

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div onClick={(e) => e.stopPropagation()} className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-fade-up text-xs flex flex-col max-h-[85vh]">
        <div className="bg-gradient-to-r from-darazBlue to-indigo-900 text-white px-5 py-4 flex justify-between items-center shrink-0">
          <div>
            <span className="text-[10px] text-amber-300 font-extrabold uppercase tracking-wider">Exclusive Combo Offer</span>
            <h3 className="text-base font-black">🎁 Build Your Custom Bundle & Save 20%</h3>
          </div>
          <button onClick={onClose} className="bg-white/10 hover:bg-white/20 w-7 h-7 rounded-full font-bold cursor-pointer">✕</button>
        </div>

        <div className="p-4 overflow-y-auto space-y-2">
          <p className="text-[11px] text-gray-500 mb-2">
            Tick any <strong>2 or more solutions</strong> below to automatically unlock a flat <strong>20% instant discount</strong>:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {products.map((item) => {
              const checked = selectedIds.includes(item.id);
              return (
                <label
                  key={item.id}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-2 cursor-pointer transition-all ${
                    checked ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600' : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleItem(item.id)}
                      className="rounded border-gray-300 text-indigo-600 cursor-pointer"
                    />
                    <div className="min-w-0">
                      <span className="text-[9px] font-extrabold uppercase text-indigo-600 block">{item.category}</span>
                      <span className="font-bold text-gray-900 truncate block">{item.title}</span>
                    </div>
                  </div>
                  <span className="font-black text-gray-900 shrink-0">{formatPrice(item.price)}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 bg-gray-50 flex flex-wrap justify-between items-center gap-3 shrink-0">
          <div>
            <div className="text-[11px] text-gray-500">
              Selected: <strong>{chosenProducts.length} Solutions</strong>
              {hasDiscount && (
                <span className="ml-2 bg-emerald-100 text-emerald-700 font-extrabold px-2 py-0.5 rounded-full">
                  🎉 20% OFF (-{formatPrice(savedAmount)})
                </span>
              )}
            </div>
            <div className="text-base font-black text-gray-900 mt-0.5">
              Bundle Total: <span className="text-darazOrange">{formatPrice(finalBundlePrice)}</span>
              {hasDiscount && <span className="text-xs text-gray-400 line-through ml-2">{formatPrice(rawTotal)}</span>}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCheckoutBundle}
            className="bg-darazOrange hover:bg-orange-600 text-white font-extrabold px-5 py-2.5 rounded-xl shadow-sm cursor-pointer"
          >
            {hasDiscount ? `⚡ Checkout Bundle (${formatPrice(finalBundlePrice)}) ➔` : 'Select 2+ Items to Unlock 20%'}
          </button>
        </div>
      </div>
    </div>
  );
}
