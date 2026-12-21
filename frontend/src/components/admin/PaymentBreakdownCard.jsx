import React from 'react';

// পেমেন্ট মেথড অনুযায়ী (Card/PayPal vs Crypto vs Wallet) রেভিনিউ ব্রেকডাউন কার্ড
export default function PaymentBreakdownCard({ orders = [] }) {
  const sumByMethod = (filterFn) =>
    orders.filter(filterFn).reduce((sum, o) => sum + (Number(o.amount) || 0), 0);

  const paddleTotal = sumByMethod((o) => o.paymentMethod === 'paddle');
  const cryptoTotal = sumByMethod((o) => o.paymentMethod === 'crypto');
  const walletTotal = sumByMethod((o) => o.paymentMethod === 'wallet_credit');
  const grandTotal = Math.max(1, paddleTotal + cryptoTotal + walletTotal);

  const channels = [
    { label: '💳 Global Cards & PayPal', amount: paddleTotal, pct: Math.round((paddleTotal / grandTotal) * 100), color: 'bg-indigo-600' },
    { label: '₿ Crypto (USDT TRC20)', amount: cryptoTotal, pct: Math.round((cryptoTotal / grandTotal) * 100), color: 'bg-emerald-500' },
    { label: '🎁 Referral Wallet Credit', amount: walletTotal, pct: Math.round((walletTotal / grandTotal) * 100), color: 'bg-darazOrange' }
  ];

  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs space-y-3 text-xs">
      <div className="flex justify-between items-center">
        <h3 className="font-extrabold text-gray-900 text-sm">Revenue by Payment Gateway</h3>
        <span className="text-[10px] font-bold text-gray-400">Live Split</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {channels.map((ch) => (
          <div key={ch.label} className="p-3 rounded-lg bg-gray-50 border border-gray-200/80 space-y-1.5">
            <div className="flex justify-between items-center font-bold text-gray-700 text-[11px]">
              <span>{ch.label}</span>
              <span className="text-gray-900 font-black">${ch.amount.toFixed(2)}</span>
            </div>
            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div style={{ width: `${ch.pct}%` }} className={`h-full ${ch.color} rounded-full`}></div>
            </div>
            <div className="text-[10px] text-gray-400 font-semibold">{ch.pct}% of total volume</div>
          </div>
        ))}
      </div>
    </div>
  );
}
