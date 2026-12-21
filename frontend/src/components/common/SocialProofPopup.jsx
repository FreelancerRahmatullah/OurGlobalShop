import React, { useState, useEffect } from 'react';

// ভিজিটরদের বিশ্বাস বাড়ানোর জন্য বাম কোণায় হালকা লাইভ অর্ডার নোটিফিকেশন
export default function SocialProofPopup({ isAdminView }) {
  const [visibleItem, setVisibleItem] = useState(null);

  const recentActivities = [
    { name: 'Liam M.', country: '🇺🇸 United States', item: 'Verified USA Business PayPal', time: '3 mins ago' },
    { name: 'Sophie K.', country: '🇬🇧 United Kingdom', item: 'Wise Multi-Currency Business', time: '7 mins ago' },
    { name: 'Noah R.', country: '🇨🇦 Canada', item: 'Verified Chime Bank + VCC', time: '12 mins ago' },
    { name: 'Lucas B.', country: '🇩🇪 Germany', item: 'Venmo ID & Bank Verified', time: '18 mins ago' }
  ];

  useEffect(() => {
    if (isAdminView) return;
    let idx = 0;

    const showNext = () => {
      setVisibleItem(recentActivities[idx % recentActivities.length]);
      idx += 1;
      setTimeout(() => setVisibleItem(null), 4500);
    };

    const initialTimer = setTimeout(showNext, 6000);
    const loopTimer = setInterval(showNext, 22000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(loopTimer);
    };
  }, [isAdminView]);

  if (!visibleItem || isAdminView) return null;

  return (
    <div className="fixed bottom-4 left-4 z-30 hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur-md border border-gray-200 shadow-xl rounded-xl p-3 max-w-xs animate-fade-up">
      <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 font-black text-xs flex items-center justify-center shrink-0">
        ✓
      </div>
      <div className="text-[11px] leading-snug min-w-0">
        <p className="text-gray-800 font-bold truncate">
          {visibleItem.name} <span className="font-normal text-gray-500">({visibleItem.country})</span>
        </p>
        <p className="text-indigo-600 font-extrabold truncate">{visibleItem.item}</p>
        <span className="text-[9px] text-gray-400">Verified Purchase • {visibleItem.time}</span>
      </div>
    </div>
  );
}
