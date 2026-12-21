import React from 'react';

// আসল MongoDB অর্ডার ডাটার ওপর ভিত্তি করে ডায়নামিক চার্ট ও স্ট্যাট ড্যাশবোর্ড
export default function AdminOverview({ products = [], orders = [], onViewAllOrders }) {
  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.amount) || 0), 0);
  const avgOrder = orders.length > 0 ? totalRevenue / orders.length : 0;

  // আসল অর্ডারগুলোর দাম থেকে চার্টের বার (%) তৈরি করা হচ্ছে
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
    <div className="space-y-6">
      {/* ১. উপরের ৪টি আসল KPI স্ট্যাট কার্ড */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-xs text-gray-500 font-semibold">
            <span>Total Revenue</span>
            <span className="text-emerald-600 font-bold">↗</span>
          </div>
          <div className="text-2xl font-black text-gray-900 mt-2">${totalRevenue.toFixed(2)}</div>
          <div className="mt-2 flex items-center gap-1.5 text-[11px]">
            <span className="bg-emerald-50 text-emerald-600 font-bold px-1.5 py-0.5 rounded">Live Data</span>
            <span className="text-gray-400">verified sales</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-xs text-gray-500 font-semibold">
            <span>Total Orders</span>
            <span>🛍️</span>
          </div>
          <div className="text-2xl font-black text-gray-900 mt-2">{orders.length}</div>
          <div className="mt-2 flex items-center gap-1.5 text-[11px]">
            <span className="bg-indigo-50 text-indigo-600 font-bold px-1.5 py-0.5 rounded">Active</span>
            <span className="text-gray-400">all time orders</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-xs text-gray-500 font-semibold">
            <span>Active Services</span>
            <span className="text-indigo-600 font-bold">↗</span>
          </div>
          <div className="text-2xl font-black text-gray-900 mt-2">{products.length}</div>
          <div className="mt-2 flex items-center gap-1.5 text-[11px]">
            <span className="bg-emerald-50 text-emerald-600 font-bold px-1.5 py-0.5 rounded">100%</span>
            <span className="text-gray-400">in stock & ready</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
          <div className="flex justify-between items-center text-xs text-gray-500 font-semibold">
            <span>Average Order Value</span>
            <span>💲</span>
          </div>
          <div className="text-2xl font-black text-gray-900 mt-2">${avgOrder.toFixed(2)}</div>
          <div className="mt-2 flex items-center gap-1.5 text-[11px]">
            <span className="bg-emerald-50 text-emerald-600 font-bold px-1.5 py-0.5 rounded">USD</span>
            <span className="text-gray-400">per transaction</span>
          </div>
        </div>
      </div>

      {/* ২. মাঝখানের Real Revenue Chart ও Top Services */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white p-5 rounded-xl border border-gray-200 shadow-xs flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="font-extrabold text-gray-900 text-sm">Real-Time Order Revenue Chart</h3>
            <p className="text-[11px] text-gray-400">Hover over any bar to inspect individual order value</p>
          </div>

          <div className="h-44 flex items-end justify-between gap-2.5 pt-6 pb-2 px-2 border-b border-gray-100">
            {dynamicBars.map((bar, i) => (
              <div key={i} title={`${bar.label}: $${bar.amount}`} className="flex-1 flex flex-col items-center justify-end h-full group cursor-pointer">
                <span className="text-[9px] font-bold text-gray-500 opacity-0 group-hover:opacity-100 mb-1">${bar.amount}</span>
                <div style={{ height: `${bar.heightPct}%` }} className="w-full max-w-[24px] bg-emerald-500 group-hover:bg-indigo-600 rounded-t transition-all"></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-gray-400 pt-2">
            <span>Oldest Recent</span>
            <span className="font-bold text-emerald-600">● Live MongoDB Sync</span>
            <span>Latest Order</span>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
          <h3 className="font-extrabold text-gray-900 text-sm">Top Verified Services</h3>
          <p className="text-[11px] text-gray-400 mb-4">Featured catalog inventory</p>
          <div className="space-y-3.5">
            {products.slice(0, 4).map((p, idx) => (
              <div key={p.id || idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-8 h-8 rounded-lg ${p.badgeColor || 'bg-indigo-600'} text-white font-black text-[10px] flex items-center justify-center shrink-0`}>
                    {p.category.slice(0, 3).toUpperCase()}
                  </div>
                  <div className="truncate">
                    <div className="font-bold text-gray-800 truncate">{p.title}</div>
                    <div className="text-[11px] text-gray-400">{p.category}</div>
                  </div>
                </div>
                <div className="font-extrabold text-gray-900 shrink-0 ml-2">${Number(p.price)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ৩. নিচের Recent Orders টেবিল */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-extrabold text-gray-900 text-sm">Recent Orders</h3>
          <button onClick={onViewAllOrders} className="text-xs font-bold text-indigo-600 hover:underline cursor-pointer">
            Manage All Orders ➔
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-400 font-semibold border-b border-gray-100">
              <tr>
                <th className="py-3 px-5">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Service</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Payment</th>
                <th className="py-3 px-5 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {orders.slice(0, 5).map((ord) => (
                <tr key={ord.orderId} className="hover:bg-gray-50/70">
                  <td className="py-3 px-5 font-bold text-gray-900">{ord.orderId}</td>
                  <td className="py-3 px-4">{ord.buyerEmail || ord.email}</td>
                  <td className="py-3 px-4 truncate max-w-[180px]">{ord.productTitle}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${ord.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                      {ord.status || 'Pending'}
                    </span>
                  </td>
                  <td className="py-3 px-4 uppercase font-semibold text-gray-500">{ord.paymentMethod}</td>
                  <td className="py-3 px-5 text-right font-extrabold text-gray-900">${Number(ord.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
