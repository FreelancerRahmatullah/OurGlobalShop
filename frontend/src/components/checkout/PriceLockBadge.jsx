import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';

// চেকআউটে ১০ মিনিটের কারেন্সি রেট ও প্রাইস লক টাইমার
export default function PriceLockBadge() {
  const { currency } = useStore();
  const [secs, setSecs] = useState(600); // ১০ মিনিট

  useEffect(() => {
    const t = setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  const m = String(Math.floor(secs / 60)).padStart(2, '0');
  const s = String(secs % 60).padStart(2, '0');

  return (
    <div className="bg-indigo-50 border border-indigo-200 text-indigo-800 px-3 py-1.5 rounded-lg flex justify-between items-center text-[11px] font-bold">
      <span>🔒 {currency || 'USD'} Exchange Rate & Offer Locked</span>
      <span className="font-mono font-black text-indigo-600">{m}:{s}</span>
    </div>
  );
}
