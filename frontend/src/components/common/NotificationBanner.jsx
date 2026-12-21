import React from 'react';

// ব্রাউজারের সাধারণ alert()-এর বদলে প্রফেশনাল SaaS নোটিফিকেশন ব্যানার
export default function NotificationBanner({ notice, onClose }) {
  if (!notice?.text) return null;

  const isError = notice.type === 'error';
  const isWarning = notice.type === 'warning';

  const styleClass = isError
    ? 'bg-red-600 text-white border-red-700'
    : isWarning
    ? 'bg-amber-500 text-slate-950 border-amber-600'
    : 'bg-gray-900 text-white border-gray-800';

  const icon = isError ? '⚠️' : isWarning ? '🔒' : '✓';

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 w-full max-w-md pointer-events-none">
      <div
        className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl shadow-2xl border text-xs font-extrabold animate-fade-up ${styleClass}`}
      >
        <div className="flex items-center gap-2.5">
          <span className="text-sm">{icon}</span>
          <span>{notice.text}</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="opacity-75 hover:opacity-100 font-bold cursor-pointer pl-2"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
