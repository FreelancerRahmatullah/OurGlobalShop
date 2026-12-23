import React, { useState, useEffect } from 'react';

// মোবাইল বটম নেভিগেশনের ওপরে পরিচ্ছন্নভাবে থাকা Back-to-Top বাটন
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 450);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      title="Back to Top"
      className="fixed bottom-16 lg:bottom-5 left-3 z-30 bg-darazBlue/90 hover:bg-darazOrange text-white font-extrabold text-[10px] px-2.5 py-1.5 rounded-full shadow-md border border-white/20 backdrop-blur-xs transition-all cursor-pointer"
    >
      ↑ Top
    </button>
  );
}
