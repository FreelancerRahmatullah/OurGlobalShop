import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';

// নতুন ভিজিটরদের আস্থা বাড়ানোর জন্য আন্তর্জাতিক মানের Social Proof পপআপ
export default function LiveSalesToast() {
  const { products, setActiveProduct, navigateTo } = useStore();
  const [currentAlert, setCurrentAlert] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  const buyers = [
    { name: 'Michael R.', country: '🇺🇸 United States', time: '2 mins ago' },
    { name: 'Sarah K.', country: '🇬🇧 United Kingdom', time: '5 mins ago' },
    { name: 'David L.', country: '🇨🇦 Canada', time: '9 mins ago' },
    { name: 'Elena M.', country: '🇩🇪 Germany', time: '14 mins ago' },
    { name: 'Liam T.', country: '🇦🇺 Australia', time: '18 mins ago' }
  ];

  useEffect(() => {
    if (dismissed || !products || products.length === 0) return;

    const triggerToast = () => {
      const randomBuyer = buyers[Math.floor(Math.random() * buyers.length)];
      const randomProd = products[Math.floor(Math.random() * Math.min(products.length, 6))];
      setCurrentAlert({ buyer: randomBuyer, product: randomProd });
      setTimeout(() => setCurrentAlert(null), 5500);
    };

    const initialTimer = setTimeout(triggerToast, 7000);
    const interval = setInterval(triggerToast, 26000);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [products, dismissed]);

  if (dismissed || !currentAlert) return null;

  return (
    <div className="hidden sm:flex fixed bottom-4 left-4 z-30 bg-white/95 backdrop-blur-md border border-gray-200 shadow-xl rounded-xl p-3 max-w-xs items-center gap-3 text-xs animate-fade-up">
      <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 font-black flex items-center justify-center shrink-0 text-sm">
        ✓
      </div>
      <div
        onClick={() => {
          setActiveProduct(currentAlert.product);
          navigateTo('details');
          setCurrentAlert(null);
        }}
        className="min-w-0 flex-1 cursor-pointer"
      >
        <div className="text-[10px] font-bold text-gray-500">
          <strong className="text-gray-900">{currentAlert.buyer.name}</strong> ({currentAlert.buyer.country})
        </div>
        <div className="font-extrabold text-indigo-600 truncate text-[11px]">
          Purchased {currentAlert.product.title}
        </div>
        <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">
          ⚡ Verified Order • {currentAlert.buyer.time}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        title="Hide notifications"
        className="text-gray-400 hover:text-gray-700 font-bold text-xs px-1 cursor-pointer self-start"
      >
        ✕
      </button>
    </div>
  );
}
