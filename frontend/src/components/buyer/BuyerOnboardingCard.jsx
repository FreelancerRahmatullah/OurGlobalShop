import React from 'react';

// নতুন কাস্টমারদের প্রোফাইল ও প্রথম অর্ডার সম্পূর্ণ করতে উৎসাহিত করার ৪-ধাপের Onboarding Checklist
export default function BuyerOnboardingCard({ user, orders = [], onGoTab }) {
  const steps = [
    { id: 'signup', label: 'Account Verified', done: true, tab: 'profile' },
    { id: 'profile', label: 'Complete Address', done: Boolean(user?.address && user?.country), tab: 'profile' },
    { id: 'wallet', label: 'Add Refund Wallet', done: Boolean(user?.cryptoWallet), tab: 'payments' },
    { id: 'order', label: 'First Order Placed', done: orders.length > 0, tab: 'orders' }
  ];

  const completed = steps.filter((s) => s.done).length;
  const pct = Math.round((completed / steps.length) * 100);

  // সব ধাপ শেষ হলে একটি প্রিমিয়াম ব্যাজ দেখাবে
  if (pct === 100) return null;

  return (
    <div className="bg-gradient-to-r from-indigo-950 via-darazBlue to-slate-900 text-white rounded-xl border border-indigo-500/30 p-4 shadow-xs text-xs space-y-3">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
            🚀 Quick Account Setup ({pct}% Complete)
          </span>
          <h4 className="font-extrabold text-sm">Complete 4 Quick Steps to Unlock Pro Buyer Status</h4>
        </div>
        <span className="bg-white/15 px-2.5 py-1 rounded-full font-black text-[11px]">
          {completed}/{steps.length} Done
        </span>
      </div>

      {/* প্রোগ্রেস বার */}
      <div className="w-full h-1.5 bg-white/15 rounded-full overflow-hidden">
        <div style={{ width: `${pct}%` }} className="h-full bg-emerald-400 rounded-full transition-all duration-300" />
      </div>

      {/* ৪টি ক্লিকেবল ধাপ */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {steps.map((st) => (
          <button
            key={st.id}
            type="button"
            onClick={() => !st.done && onGoTab && onGoTab(st.tab)}
            className={`p-2 rounded-lg border text-left text-[11px] font-bold transition-all cursor-pointer ${
              st.done
                ? 'bg-emerald-500/20 border-emerald-400/30 text-emerald-200'
                : 'bg-white/10 hover:bg-white/20 border-white/15 text-white'
            }`}
          >
            {st.done ? '✓ ' : '○ '}
            {st.label}
          </button>
        ))}
      </div>
    </div>
  );
}
