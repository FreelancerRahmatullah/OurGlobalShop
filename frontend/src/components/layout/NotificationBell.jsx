import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';

// নোটিফিকেশনে ক্লিক করলে সরাসরি Admin বা Buyer ড্যাশবোর্ডের ওই নির্দিষ্ট ট্যাবে নিয়ে যাবে
export default function NotificationBell({ user, onNavigate }) {
  const { orders } = useStore();
  const [open, setOpen] = useState(false);
  const [seenIds, setSeenIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ogs_seen_notifs') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!user) setOpen(false);
  }, [user]);

  if (!user) return null;

  const alerts =
    user.role === 'admin'
      ? orders
          .filter((o) => o.status !== 'Delivered')
          .map((o) => ({
            id: `admin-${o.orderId}`,
            title: `New Order: ${o.orderId}`,
            sub: `${o.productTitle} • $${Number(o.amount || 0).toFixed(2)}`,
            target: 'admin',
            tabKey: 'ogs_admin_tab',
            tabValue: 'orders'
          }))
      : orders
          .filter((o) => o.status === 'Delivered')
          .map((o) => ({
            id: `buyer-${o.orderId}`,
            title: `Order Delivered: ${o.orderId}`,
            sub: `${o.productTitle} — Click to view credentials`,
            target: 'buyer',
            tabKey: 'ogs_buyer_tab',
            tabValue: 'orders'
          }));

  const unreadCount = alerts.filter((a) => !seenIds.includes(a.id)).length;

  const handleToggle = () => {
    const nextOpen = !open;
    setOpen(nextOpen);
    if (nextOpen && unreadCount > 0) {
      const updatedSeen = Array.from(new Set([...seenIds, ...alerts.map((a) => a.id)]));
      setSeenIds(updatedSeen);
      localStorage.setItem('ogs_seen_notifs', JSON.stringify(updatedSeen));
    }
  };

  const handleAlertClick = (item) => {
    setOpen(false);
    localStorage.setItem(item.tabKey, item.tabValue);
    if (onNavigate) onNavigate(item.target);
    window.dispatchEvent(new CustomEvent('ogs-switch-tab', { detail: { role: item.target, tab: item.tabValue } }));
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleToggle}
        title="Notifications"
        className="relative p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-gray-100 hover:bg-orange-100 text-gray-800 cursor-pointer transition-colors"
      >
        <span className="text-sm sm:text-base leading-none">🔔</span>
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] sm:text-[10px] font-black min-w-[16px] h-4 sm:min-w-[20px] sm:h-5 px-1 rounded-full flex items-center justify-center animate-pulse shadow-xs">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-50 text-xs animate-fade-up">
          <div className="bg-darazBlue text-white px-4 py-2.5 flex justify-between items-center">
            <span className="font-extrabold">Notifications ({alerts.length})</span>
            <button type="button" onClick={() => setOpen(false)} className="text-gray-300 hover:text-white font-bold cursor-pointer">✕</button>
          </div>

          <div className="max-h-64 overflow-y-auto divide-y divide-gray-100">
            {alerts.length === 0 ? (
              <p className="p-6 text-center text-gray-400">No new notifications right now.</p>
            ) : (
              alerts.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleAlertClick(item)}
                  className="p-3 hover:bg-indigo-50/70 cursor-pointer transition-colors flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="font-extrabold text-gray-900">{item.title}</div>
                    <div className="text-[11px] text-gray-500 truncate mt-0.5">{item.sub}</div>
                  </div>
                  <span className="text-indigo-600 font-bold shrink-0">➔</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
