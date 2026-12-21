import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';

// ইউরোপ ও আন্তর্জাতিক মানের GDPR Cookie Consent ব্যানার
export default function CookieBanner() {
  const { navigateTo } = useStore();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('ogs_cookie_consent');
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('ogs_cookie_consent', 'true');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-3 left-3 right-3 sm:left-6 sm:right-auto sm:max-w-md z-50 bg-[#0b1120] text-white border border-white/15 rounded-2xl shadow-2xl p-4 text-xs animate-fade-up">
      <div className="flex items-start gap-3">
        <span className="text-xl shrink-0">🍪</span>
        <div className="space-y-2">
          <p className="text-gray-200 leading-relaxed text-[11px]">
            We use essential cookies to keep your cart, currency preferences, and secure checkout active. Read our{' '}
            <button
              type="button"
              onClick={() => navigateTo && navigateTo('privacy')}
              className="text-orange-400 font-bold underline cursor-pointer"
            >
              Privacy Policy
            </button>
            .
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAccept}
              className="bg-darazOrange hover:bg-orange-600 text-white font-extrabold px-4 py-1.5 rounded-lg text-[11px] cursor-pointer"
            >
              Accept & Continue
            </button>
            <button
              type="button"
              onClick={handleAccept}
              className="bg-white/10 hover:bg-white/20 text-gray-300 font-bold px-3 py-1.5 rounded-lg text-[11px] cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
