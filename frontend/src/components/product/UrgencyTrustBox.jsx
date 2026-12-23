import React, { useState, useEffect } from 'react';

// লিমিটেড টাইম অফার কাউন্টডাউন, লাইভ ভিউয়ার কাউন্টার ও ১৪-দিনের রিফান্ড গ্যারান্টি সিল
export default function UrgencyTrustBox({ stockCount = 7 }) {
  const [secondsLeft, setSecondsLeft] = useState(9840); // ২ ঘণ্টা ৪৪ মিনিট
  const [viewers] = useState(() => Math.floor(9 + Math.random() * 11));

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 9840));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const stockPct = Math.min(100, Math.max(15, Math.round((stockCount / 15) * 100)));

  return (
    <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200/90 space-y-2 text-xs">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <span className="text-[11px] font-extrabold text-rose-600 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping"></span>
          👀 {viewers} global buyers viewing this right now
        </span>
        <span className="bg-slate-900 text-amber-300 font-mono font-black text-[11px] px-2.5 py-0.5 rounded">
          ⏳ Offer Ends: {hrs}:{mins}:{secs}
        </span>
      </div>

      {/* স্টক স্কার্সিটি প্রোগ্রেস বার */}
      <div className="space-y-1">
        <div className="flex justify-between text-[10px] font-bold text-gray-700">
          <span>🔥 High Demand: Only <strong>{stockCount}</strong> slots left at this discounted rate</span>
          <span className="text-darazOrange">{100 - stockPct}% Claimed</span>
        </div>
        <div className="w-full h-1.5 bg-amber-200/70 rounded-full overflow-hidden">
          <div style={{ width: `${100 - stockPct}%` }} className="h-full bg-darazOrange rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
