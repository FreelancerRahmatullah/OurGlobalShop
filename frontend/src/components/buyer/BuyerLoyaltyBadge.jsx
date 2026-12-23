import React from 'react';
import { useStore } from '../../context/StoreContext';

// বায়ারের মোট খরচের ওপর ভিত্তি করে অটোমেটিক VIP Loyalty Tier প্রোগ্রেস বার
export default function BuyerLoyaltyBadge({ totalSpent = 0 }) {
  const { formatPrice } = useStore();
  const spent = Number(totalSpent || 0);

  const tier =
    spent >= 500
      ? { name: '👑 Gold Enterprise VIP', next: null, pct: 100, color: 'bg-amber-500' }
      : spent >= 200
      ? { name: '🥈 Silver Partner', next: 500, pct: Math.round((spent / 500) * 100), color: 'bg-indigo-600' }
      : { name: '★ Verified Member', next: 200, pct: Math.min(100, Math.round((spent / 200) * 100)), color: 'bg-emerald-500' };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-xs px-4 py-2.5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
      <div className="flex items-center gap-2">
        <span className="font-extrabold text-gray-900">{tier.name}</span>
        <span className="text-[11px] text-gray-400">
          {tier.next
            ? `• Spend ${formatPrice(tier.next - spent)} more to unlock next VIP tier`
            : '• Maximum VIP Priority Unlocked!'}
        </span>
      </div>

      <div className="w-full sm:w-44 flex items-center gap-2">
        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div style={{ width: `${tier.pct}%` }} className={`h-full ${tier.color} rounded-full transition-all`}></div>
        </div>
        <span className="text-[10px] font-extrabold text-gray-600 shrink-0">{tier.pct}%</span>
      </div>
    </div>
  );
}
