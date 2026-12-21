import React from 'react';
import { scrollToSection } from '../../utils/scrollToSection';

// ল্যাপটপ ও ডেস্কটপের জন্য স্থির (Sticky Fixed) বাম ক্যাটাগরি সাইডবার
export default function CategorySidebar({ selectedCategory = 'All', onSelectCategory }) {
  const categories = [
    { name: "All Verified Accounts", tag: "All", icon: "🌐" },
    { name: "PayPal Personal & Business", tag: "PayPal", icon: "💳" },
    { name: "Venmo Verified (USA)", tag: "Venmo", icon: "💸" },
    { name: "Cash App BTC Enabled", tag: "CashApp", icon: "💲" },
    { name: "Chime & USA Bank", tag: "Chime", icon: "🏦" },
    { name: "Wise Multi-Currency", tag: "Wise", icon: "🌍" },
    { name: "WeChat & QQ Accounts", tag: "WeChat", icon: "💬" },
    { name: "Crypto (Binance/Bybit)", tag: "Crypto", icon: "₿" },
    { name: "Social & Ad Accounts", tag: "Social", icon: "📢" }
  ];

  const handleSelect = (tag) => {
    if (onSelectCategory) onSelectCategory(tag);
    scrollToSection('catalog');
  };

  return (
    <aside
      style={{ position: 'sticky', top: '112px' }}
      className="hidden lg:block bg-white p-4 rounded-2xl shadow-xs border border-gray-200 z-20"
    >
      <h2 className="font-extrabold text-darazBlue mb-3 pb-2.5 border-b border-gray-100 text-xs uppercase tracking-wider flex items-center justify-between">
        <span>Account Categories</span>
        <span className="text-darazOrange">☰</span>
      </h2>
      <ul className="space-y-1 text-xs">
        {categories.map((cat) => {
          const active = selectedCategory === cat.tag;
          return (
            <li
              key={cat.tag}
              onClick={() => handleSelect(cat.tag)}
              className={`px-3 py-2.5 rounded-xl cursor-pointer transition-all flex justify-between items-center font-bold ${
                active
                  ? 'bg-darazOrange text-white shadow-xs'
                  : 'text-gray-700 hover:text-darazOrange hover:bg-orange-50'
              }`}
            >
              <span className="flex items-center gap-2 truncate">
                <span>{cat.icon}</span>
                <span className="truncate">{cat.name}</span>
              </span>
              <span className={`text-xs ${active ? 'text-white' : 'text-gray-400'}`}>›</span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
