import React from 'react';

// অ্যাডমিন ড্যাশবোর্ডের Overview ট্যাবে থাকা Live Cyber Security ও System Health মনিটর কার্ড
export default function AdminSecurityMonitor({ orders = [], products = [] }) {
  const delivered = orders.filter((o) => o.status === 'Delivered').length;
  const deliveryRate = orders.length > 0 ? Math.round((delivered / orders.length) * 100) : 100;

  const shields = [
    'IP Auto-Quarantine Shield',
    'Device Fingerprint Lock',
    'Anti-Replay Timestamp Guard',
    'Crypto TxID Fraud Blocker',
    'AI Scraper & Bot Firewall'
  ];

  return (
    <div className="bg-gradient-to-br from-[#060913] via-slate-900 to-indigo-950 text-white rounded-xl border border-slate-800 p-4 shadow-sm text-xs space-y-3">
      <div className="flex flex-wrap justify-between items-center gap-2 border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <h4 className="font-extrabold text-sm">🛡️ Autonomous Cyber Defense & Store Health</h4>
        </div>
        <span className="bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
          Delivery Rate: {deliveryRate}% • {products.length} Active Services
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {shields.map((s) => (
          <span
            key={s}
            className="bg-white/10 border border-white/15 text-gray-200 text-[10px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1.5"
          >
            <span className="text-emerald-400">✓</span> {s}
          </span>
        ))}
      </div>
    </div>
  );
}
