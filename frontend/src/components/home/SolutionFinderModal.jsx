import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';

// ৩০ সেকেন্ডের স্মার্ট কুইজের মাধ্যমে কাস্টমারের জন্য সেরা সলিউশন সাজেস্ট করার মডাল
export default function SolutionFinderModal({ isOpen, onClose }) {
  const { products, formatPrice, setActiveProduct, navigateTo, setCheckoutProduct } = useStore();
  const [goal, setGoal] = useState('gateway');
  const [region, setRegion] = useState('USA');

  if (!isOpen) return null;

  const categoryMap = {
    gateway: 'PayPal',
    banking: 'Wise',
    usfintech: 'Chime',
    crypto: 'Crypto',
    ads: 'Social'
  };

  const targetCat = categoryMap[goal] || 'PayPal';
  const recommended =
    products.find((p) => p.category?.toLowerCase().includes(targetCat.toLowerCase())) || products[0];

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div onClick={(e) => e.stopPropagation()} className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-fade-up text-xs">
        <div className="bg-darazBlue text-white px-5 py-4 flex justify-between items-center">
          <div>
            <span className="text-[10px] text-orange-400 font-bold uppercase tracking-wider">Smart Recommendation Engine</span>
            <h3 className="text-base font-extrabold">🎯 Find Your Best Business Solution</h3>
          </div>
          <button onClick={onClose} className="bg-white/10 hover:bg-white/20 w-7 h-7 rounded-full font-bold cursor-pointer">✕</button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <label className="block font-extrabold text-gray-800 mb-1.5">1. What is your primary business goal?</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { id: 'gateway', label: '💳 Accept Global Card & PayPal' },
                { id: 'banking', label: '🌍 Multi-Currency IBAN & Treasury' },
                { id: 'usfintech', label: '🏦 US Business Fintech Onboarding' },
                { id: 'crypto', label: '₿ Web3 & Crypto API Checkout' },
                { id: 'ads', label: '📢 Scale Meta & Google Ads' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setGoal(opt.id)}
                  className={`p-2.5 rounded-xl border text-left font-bold transition-all cursor-pointer ${
                    goal === opt.id ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-extrabold text-gray-800 mb-1.5">2. Target Operating Region?</label>
            <div className="grid grid-cols-3 gap-2">
              {['USA', 'UK / EU', 'Global'].map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setRegion(reg)}
                  className={`py-2 rounded-lg border font-bold cursor-pointer ${
                    region === reg ? 'border-darazOrange bg-orange-50 text-darazOrange' : 'border-gray-200 text-gray-600'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          {recommended && (
            <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-extrabold uppercase text-emerald-700">✓ Best Match for {region}</span>
                <span className="text-sm font-black text-darazOrange">{formatPrice(recommended.price)}</span>
              </div>
              <div className="font-extrabold text-gray-900 text-sm">{recommended.title}</div>
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    setActiveProduct(recommended);
                    navigateTo('details');
                  }}
                  className="flex-1 bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 font-bold py-2 rounded-lg cursor-pointer"
                >
                  View Details
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    setCheckoutProduct(recommended);
                  }}
                  className="flex-1 bg-darazOrange hover:bg-orange-600 text-white font-extrabold py-2 rounded-lg cursor-pointer"
                >
                  ⚡ Buy Now
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
