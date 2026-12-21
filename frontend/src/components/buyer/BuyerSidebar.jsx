import React from 'react';

// ল্যাপটপ ও ডেস্কটপের জন্য স্লিম সাইডবার মেনু (Billing & Invoices ট্যাবসহ)
export default function BuyerSidebar({ activeTab, setActiveTab, onLogout }) {
  const menuItems = [
    { id: 'orders', label: 'Order History', icon: '🛍️' },
    { id: 'billing', label: 'Billing & Invoices', icon: '🧾' },
    { id: 'referral', label: 'Refer & Earn', icon: '🎁', badge: '10%' },
    { id: 'profile', label: 'Profile Information', icon: '👤' },
    { id: 'payments', label: 'Payment Methods', icon: '💳' },
    { id: 'security', label: 'Settings & Security', icon: '⚙️' }
  ];

  return (
    <aside className="w-full lg:w-56 bg-white rounded-xl border border-gray-200 shadow-xs p-2.5 flex flex-col justify-between shrink-0 h-fit">
      <nav className="flex lg:flex-col gap-1 overflow-x-auto">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="text-sm">{item.icon}</span>
                <span>{item.label}</span>
              </span>
              {item.badge && (
                <span className="ml-2 bg-emerald-100 text-emerald-700 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-2.5 pt-2.5 border-t border-gray-100">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
        >
          <span>↪</span>
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}
