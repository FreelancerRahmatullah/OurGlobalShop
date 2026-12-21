import React from 'react';

// পেন্ডিং অর্ডারের জন্য লাল রঙের পালসিং Live Alert ব্যাজসহ স্লিম অ্যাডমিন সাইডবার
export default function AdminSidebar({ activeTab, setActiveTab, counts, onExitAdmin, onLogout }) {
  const pendingCount = Number(counts?.pendingOrders || 0);

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: '⊞' },
    {
      id: 'orders',
      label: 'Orders',
      icon: '🛒',
      badge: pendingCount > 0 ? `${pendingCount} New` : counts.orders,
      isAlert: pendingCount > 0
    },
    { id: 'requests', label: 'Custom Requests', icon: '📩' },
    { id: 'products', label: 'Products', icon: '📦', badge: counts.products },
    { id: 'coupons', label: 'Offer Coupons', icon: '🎟️' },
    { id: 'customers', label: 'Customers', icon: '👥' },
    { id: 'chats', label: 'Live Chats', icon: '💬' },
    { id: 'settings', label: 'Store Settings', icon: '⚙️' },
  ];

  return (
    <aside className="w-full lg:w-56 bg-white rounded-xl border border-gray-200 shadow-xs p-2.5 flex flex-col justify-between shrink-0 h-fit">
      <div className="px-2 py-1.5 mb-1.5 border-b border-gray-100 flex items-center gap-2">
        <img src="/logo-light.png" alt="OGS" className="w-7 h-7 object-contain rounded-lg" />
        <div>
          <h1 className="font-black text-gray-900 text-xs leading-none">OurGlobalShop</h1>
          <span className="text-[10px] text-gray-400 font-semibold">Admin Workspace</span>
        </div>
      </div>

      <nav className="flex lg:flex-col gap-0.5 overflow-x-auto">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                isActive ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="text-sm">{item.icon}</span>
                <span>{item.label}</span>
              </span>
              {item.badge !== undefined && (
                <span
                  className={`ml-2 px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                    item.isAlert
                      ? 'bg-red-600 text-white animate-pulse'
                      : isActive
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-2.5 pt-2.5 border-t border-gray-100 flex lg:flex-col gap-1">
        <button onClick={onExitAdmin} className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold text-gray-600 hover:bg-gray-100 cursor-pointer">
          <span>🌐</span>
          <span>Live Storefront</span>
        </button>
        <button onClick={onLogout} className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold text-red-600 hover:bg-red-50 cursor-pointer">
          <span>↪</span>
          <span>Logout Admin</span>
        </button>
      </div>
    </aside>
  );
}
