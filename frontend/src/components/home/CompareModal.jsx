import React from 'react';
import { useStore } from '../../context/StoreContext';

// ক্রস (✕) বাটন ফিক্স ও ২-৩টি প্যাকেজ পাশাপাশি তুলনা করার মডাল
export default function CompareModal({ isOpen, items = [], onClose, onRemove, onBuy }) {
  const { formatPrice } = useStore();
  if (!isOpen || !items || items.length < 2) return null;

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div onClick={(e) => e.stopPropagation()} className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-fade-up text-xs">
        <div className="bg-darazBlue text-white px-5 py-3.5 flex justify-between items-center">
          <div>
            <span className="text-[10px] text-orange-400 font-bold uppercase">Side-by-Side Comparison</span>
            <h3 className="text-base font-extrabold">Compare Business Solutions ({items.length}/3)</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="bg-white/15 hover:bg-red-500 text-white w-8 h-8 rounded-full font-bold flex items-center justify-center cursor-pointer transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-5 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-2.5 px-3 text-gray-400 font-bold w-32">Feature</th>
                {items.map((item) => (
                  <th key={item.id} className="py-2.5 px-3 min-w-[180px]">
                    <div className="flex justify-between items-start gap-2">
                      <span className="font-extrabold text-gray-900 text-xs line-clamp-2">{item.title}</span>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="text-red-500 hover:bg-red-50 px-1.5 py-0.5 rounded font-bold cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-2.5 px-3 font-bold text-gray-500">Category</td>
                {items.map((i) => <td key={i.id} className="py-2.5 px-3 font-extrabold text-indigo-600">{i.category}</td>)}
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-gray-500">Price</td>
                {items.map((i) => <td key={i.id} className="py-2.5 px-3 font-black text-sm text-darazOrange">{formatPrice(i.price)}</td>)}
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-gray-500">Client Rating</td>
                {items.map((i) => <td key={i.id} className="py-2.5 px-3 font-bold text-gray-800">★ {i.rating || '4.9'} ({i.reviews || 40} reviews)</td>)}
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-gray-500">Delivery</td>
                {items.map((i) => <td key={i.id} className="py-2.5 px-3 text-gray-600">{i.delivery || 'Instant Digital Access'}</td>)}
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-gray-500">Protection</td>
                {items.map((i) => <td key={i.id} className="py-2.5 px-3 text-emerald-700 font-bold">✓ {i.warranty || '14-Day Refund Guarantee'}</td>)}
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-gray-500">Action</td>
                {items.map((i) => (
                  <td key={i.id} className="py-3 px-3">
                    <button
                      type="button"
                      onClick={() => { onClose(); onBuy(i); }}
                      className="w-full bg-darazOrange hover:bg-orange-600 text-white font-extrabold py-2 rounded-lg cursor-pointer"
                    >
                      ⚡ Select & Buy
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
