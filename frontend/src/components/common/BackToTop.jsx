import React, { useState, useEffect } from 'react';

// নিচে স্ক্রল করলে ভেসে ওঠা স্মুথ Back-to-Top বাটন
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 380);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      title="Back to Top"
      className="fixed bottom-16 sm:bottom-20 left-4 z-30 bg-darazBlue/90 hover:bg-darazOrange text-white font-extrabold text-[11px] px-3 py-2 rounded-full shadow-lg border border-white/15 backdrop-blur-xs transition-all cursor-pointer animate-fade-up"
    >
      ↑ Top
    </button>
  );
}
