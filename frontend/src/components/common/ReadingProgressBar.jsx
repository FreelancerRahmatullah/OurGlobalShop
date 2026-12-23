import React, { useState, useEffect } from 'react';

// সব পেজের একদম ওপরে থাকা প্রিমিয়াম স্লিম স্ক্রল প্রোগ্রেস লাইন
export default function ReadingProgressBar() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setPct(total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-transparent pointer-events-none">
      <div
        style={{ width: `${pct}%` }}
        className="h-full bg-gradient-to-r from-darazOrange via-amber-400 to-indigo-500 transition-all duration-150"
      />
    </div>
  );
}
