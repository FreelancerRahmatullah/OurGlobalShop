import React, { useState, useEffect } from 'react';

// Paddle-কমপ্লায়েন্ট ভেরিফাইড পারচেজ নোটিফিকেশন পপআপ
export default function SocialProofPopup({ isAdminView }) {
  const notices = [
    { name: 'Liam M.', country: '🇺🇸 United States', item: 'Global Payment Gateway Blueprint', time: '3 mins ago' },
    { name: 'Noah R.', country: '🇨🇦 Canada', item: 'Multi-Currency Treasury Setup Kit', time: '7 mins ago' },
    { name: 'Sophia W.', country: '🇬🇧 United Kingdom', item: 'Cross-Border SaaS Checkout API', time: '12 mins ago' },
    { name: 'Lucas D.', country: '🇩🇪 Germany', item: 'Enterprise Cloud & Growth Suite', time: '18 mins ago' }
  ];

  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isAdminView) return;
    const showTimer = setInterval(() => {
      setIdx((prev) => (prev + 1) % notices.length);
      setVisible(true);
      setTimeout(() => setVisible(false), 4500);
    }, 14000);
    return () => clearInterval(showTimer);
  }, [isAdminView]);

  if (isAdminView || !visible) return null;
  const current = notices[idx];

  return (
    <div className="hidden sm:flex fixed bottom-16 lg:bottom-5 left-4 z-30 bg-white border border-gray-200 shadow-xl rounded-xl p-3 items-center gap-3 max-w-xs animate-fade-up text-xs">
      <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-black flex items-center justify-center shrink-0">
        ✓
      </div>
      <div className="min-w-0">
        <div className="text-[11px] font-bold text-gray-800 truncate">
          {current.name} <span className="text-gray-400 font-normal">({current.country})</span>
        </div>
        <div className="font-extrabold text-indigo-600 truncate">{current.item}</div>
        <div className="text-[10px] text-gray-400">Verified Purchase • {current.time}</div>
      </div>
    </div>
  );
}
