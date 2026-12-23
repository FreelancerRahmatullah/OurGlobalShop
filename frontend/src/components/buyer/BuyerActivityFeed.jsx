import React from 'react';
import { useStore } from '../../context/StoreContext';

// বায়ারের সাম্প্রতিক অর্ডার ও ডেলিভারি কার্যক্রমের সংক্ষিপ্ত টাইমলাইন
export default function BuyerActivityFeed({ orders = [] }) {
  const { formatPrice } = useStore();
  if (!orders || orders.length === 0) return null;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-4 text-xs space-y-2.5">
      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
        <h4 className="font-extrabold text-gray-900">⚡ Recent Account Activity</h4>
        <span className="text-[10px] font-bold text-gray-400">Latest {Math.min(3, orders.length)} events</span>
      </div>

      <div className="space-y-2">
        {orders.slice(0, 3).map((ord) => (
          <div key={ord.orderId} className="flex items-center justify-between gap-2 text-[11px] bg-gray-50/80 px-3 py-2 rounded-lg">
            <div className="truncate">
              <span className="font-extrabold text-indigo-600 mr-1.5">{ord.orderId}</span>
              <span className="text-gray-700 font-semibold">{ord.productTitle}</span>
            </div>
            <span className="font-black text-gray-900 shrink-0">
              {ord.status === 'Delivered' ? '✓ Delivered' : formatPrice(ord.amount)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
