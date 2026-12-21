import React from 'react';

// ছবির মতো বাম পাশের কাস্টমার অ্যাকাউন্ট সাইডবার মেনু
export default function BuyerSidebar({ activeTab, setActiveTab, onLogout }) {
  const menuItems = [
    { id: 'orders', label: 'Order History', icon: '🛍️' },
    { id: 'profile', label: 'Profile Information', icon: '👤' },
    { id: 'payments', label: 'Payment Methods', icon: '💳' },
    { id: 'security', label: 'Settings & Security', icon: '⚙️' }
  ];

  return (
    <aside className="w-full lg:w-64 bg-white rounded-xl border border-gray-200 shadow-xs p-3 flex flex-col justify-between shrink-0 h-fit">
      {/* মেনু লিস্ট */}
      <nav className="flex lg:flex-col gap-1 overflow-x-auto">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span className="text-sm">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* নিচে লগআউট বাটন */}
      <div className="mt-3 pt-3 border-t border-gray-100">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-bold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
        >
          <span>↪</span>
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}
