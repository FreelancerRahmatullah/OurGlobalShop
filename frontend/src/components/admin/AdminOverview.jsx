import React from 'react';
import PaymentBreakdownCard from './PaymentBreakdownCard';
import AdminSecurityMonitor from './AdminSecurityMonitor';

// Live Cyber Security Monitor, KPI স্ট্যাট কার্ড ও রেভিনিউ চার্টসহ AdminOverview
export default function AdminOverview({ products = [], orders = [], onViewAllOrders }) {
  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.amount) || 0), 0);
  const avgOrder = orders.length > 0 ? totalRevenue / orders.length : 0;

  const recentTen = [...orders].slice(0, 10).reverse();
  const maxAmount = Math.max(...recentTen.map((o) => Number(o.amount) || 10), 100);
  const dynamicBars =
    recentTen.length > 0
      ? recentTen.map((o) => ({
          label: o.orderId,
          amount: Number(o.amount) || 0,
          heightPct: Math.max(18, Math.round(((Number(o.amount) || 0) / maxAmount) * 100))
        }))
      : [
          { label: 'Sample 1', amount: 65, heightPct: 45 },
          { label: 'Sample 2', amount: 110, heightPct: 80 }
        ];

  return (
    <div className="space-y-4">
      {/* ১. লাইভ সাইবার সিকিউরিটি ও স্টোর হেলথ মনিটর */}
      <AdminSecurityMonitor orders={orders} products={products} />

      {/* ২. কম্প্যাক্ট ৪টি KPI স্ট্যাট কার্ড */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-[11px] text-gray-500 font-semibold">
            <span>Total Revenue</span>
            <span className="text-emerald-600 font-bold">↗</span>
          </div>
          <div className="text-xl font-black text-gray-900 mt-1">${totalRevenue.toFixed(2)}</div>
          <span className="text-[10px] text-emerald-600 font-bold">● Verified Sales</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-[11px] text-gray-500 font-semibold">
            <span>Total Orders</span>
            <span>🛍️</span>
          </div>
          <div className="text-xl font-black text-gray-900 mt-1">{orders.length}</div>
          <span className="text-[10px] text-indigo-600 font-bold">All Time Orders</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-[11px] text-gray-500 font-semibold">
            <span>Active Solutions</span>
            <span className="text-indigo-600 font-bold">↗</span>
          </div>
          <div className="text-xl font-black text-gray-900 mt-1">{products.length}</div>
          <span className="text-[10px] text-emerald-600 font-bold">In Stock & Live</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-[11px] text-gray-500 font-semibold">
            <span>Avg. Order Value</span>
            <span>💲</span>
          </div>
          <div className="text-xl font-black text-gray-900 mt-1">${avgOrder.toFixed(2)}</div>
          <span className="text-[10px] text-gray-400 font-bold">USD / Order</span>
        </div>
      </div>

      {/* ৩. পেমেন্ট গেটওয়ে রেভিনিউ ব্রেকডাউন */}
      <PaymentBreakdownCard orders={orders} />

      {/* ৪. রেভিনিউ চার্ট ও টপ সার্ভিস */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex flex-col justify-between">
          <div className="mb-2">
            <h3 className="font-extrabold text-gray-900 text-sm">Real-Time Order Revenue Chart</h3>
            <p className="text-[11px] text-gray-400">Hover over any bar to inspect order value</p>
          </div>

          <div className="h-36 flex items-end justify-between gap-2 pt-4 pb-1 px-2 border-b border-gray-100">
            {dynamicBars.map((bar, i) => (
              <div key={i} title={`${bar.label}: $${bar.amount}`} className="flex-1 flex flex-col items-center justify-end h-full group cursor-pointer">
                <span className="text-[9px] font-bold text-gray-500 opacity-0 group-hover:opacity-100 mb-1">${bar.amount}</span>
                <div style={{ height: `${bar.heightPct}%` }} className="w-full max-w-[22px] bg-emerald-500 group-hover:bg-indigo-600 rounded-t transition-all"></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-gray-400 pt-1.5">
            <span>Oldest Recent</span>
            <span className="font-bold text-emerald-600">● Live MongoDB Sync</span>
            <span>Latest Order</span>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
          <h3 className="font-extrabold text-gray-900 text-sm">Top Solutions</h3>
          <p className="text-[11px] text-gray-400 mb-3">Featured catalog inventory</p>
          <div className="space-y-2.5">
            {products.slice(0, 4).map((p, idx) => (
              <div key={p.id || idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-7 h-7 rounded-lg ${p.badgeColor || 'bg-indigo-600'} text-white font-black text-[9px] flex items-center justify-center shrink-0`}>
                    {p.category.slice(0, 3).toUpperCase()}
                  </div>
                  <div className="truncate">
                    <div className="font-bold text-gray-800 truncate">{p.title}</div>
                    <div className="text-[10px] text-gray-400">{p.category}</div>
                  </div>
                </div>
                <div className="font-extrabold text-gray-900 shrink-0 ml-2">${Number(p.price)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ৫. Recent Orders টেবিল */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-extrabold text-gray-900 text-sm">Recent Orders</h3>
          <button onClick={onViewAllOrders} className="text-xs font-bold text-indigo-600 hover:underline cursor-pointer">
            Manage All Orders ➔
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-400 font-semibold border-b border-gray-100">
              <tr>
                <th className="py-2.5 px-4">Order ID</th>
                <th className="py-2.5 px-3">Customer</th>
                <th className="py-2.5 px-3">Service</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Payment</th>
                <th className="py-2.5 px-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {orders.slice(0, 5).map((ord) => (
                <tr key={ord.orderId} className="hover:bg-gray-50/70">
                  <td className="py-2.5 px-4 font-bold text-gray-900">{ord.orderId}</td>
                  <td className="py-2.5 px-3">{ord.buyerEmail || ord.email}</td>
                  <td className="py-2.5 px-3 truncate max-w-[180px]">{ord.productTitle}</td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${ord.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                      {ord.status || 'Pending'}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 uppercase font-semibold text-gray-500">{ord.paymentMethod}</td>
                  <td className="py-2.5 px-4 text-right font-extrabold text-gray-900">${Number(ord.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
