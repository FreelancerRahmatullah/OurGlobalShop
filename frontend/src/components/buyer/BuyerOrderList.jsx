import React, { useState } from 'react';
import CredentialSerialBox from './CredentialSerialBox';
import ReviewModal from './ReviewModal';
import { useContactLinks } from '../../hooks/useContactLinks';

// শুরুতে সর্বশেষ ৪টি অর্ডার দেখাবে এবং নিচে Show All Orders বাটন থাকবে
export default function BuyerOrderList({ orders = [] }) {
  const { getWhatsAppUrl } = useContactLinks();
  const [filterTab, setFilterTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openCredId, setOpenCredId] = useState(null);
  const [reviewOrder, setReviewOrder] = useState(null);
  const [showAllOrders, setShowAllOrders] = useState(false);

  const filteredOrders = orders.filter((ord) => {
    const matchesSearch =
      ord.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.productTitle.toLowerCase().includes(searchQuery.toLowerCase());
    if (filterTab === 'In Progress') return matchesSearch && ord.status !== 'Delivered';
    if (filterTab === 'Completed') return matchesSearch && ord.status === 'Delivered';
    return matchesSearch;
  });

  // পেজ যেন বেশি লম্বা না হয় তাই শুরুতে ৪টি অর্ডার দেখানো হচ্ছে
  const visibleOrders = showAllOrders ? filteredOrders : filteredOrders.slice(0, 4);

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-5 sm:p-6">
      <div className="mb-4">
        <h3 className="text-lg font-extrabold text-gray-900">Order History ({filteredOrders.length})</h3>
        <p className="text-xs text-gray-400">Access your delivered credentials, track orders, and leave verified reviews</p>
      </div>

      {/* সার্চ বার ও স্ট্যাটাস ফিল্টার ট্যাব */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 pb-4 border-b border-gray-100">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="🔍 Search orders by ID or account..."
          className="w-full sm:w-64 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-indigo-500"
        />

        <div className="flex items-center gap-1.5 bg-gray-100 p-1 rounded-lg text-xs font-bold">
          {['All', 'In Progress', 'Completed'].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setFilterTab(tab);
                setShowAllOrders(false);
              }}
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                filterTab === tab ? 'bg-white text-indigo-600 shadow-xs' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* অর্ডার কার্ড লিস্ট */}
      {visibleOrders.length === 0 ? (
        <div className="py-12 text-center text-xs text-gray-400">
          No orders found yet. Purchase a verified account to see it here!
        </div>
      ) : (
        <div className="space-y-3.5 mt-5">
          {visibleOrders.map((ord) => {
            const isDelivered = ord.status === 'Delivered';
            const dateStr = ord.createdAt
              ? new Date(ord.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
              : 'Today';

            return (
              <div key={ord.orderId} className="border border-gray-200 rounded-xl p-4 hover:border-indigo-200 transition-all">
                <div className="flex flex-wrap justify-between items-center gap-2 pb-2.5 border-b border-gray-100 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-gray-900">Order {ord.orderId}</span>
                    <span className="text-gray-300">|</span>
                    <span className="text-gray-400">{dateStr}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-black text-gray-900">${Number(ord.amount)}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${isDelivered ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {isDelivered ? 'Delivered' : 'Processing'}
                    </span>
                  </div>
                </div>

                <div className="pt-3 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 font-black text-xs flex items-center justify-center shrink-0">
                      OGS
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-gray-900 text-xs sm:text-sm line-clamp-2">{ord.productTitle}</h4>
                      <span className="text-[11px] text-gray-400 uppercase font-semibold block mt-0.5">
                        Payment: {ord.paymentMethod}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 w-full md:w-auto justify-end">
                    <button
                      onClick={() => setOpenCredId(openCredId === ord.orderId ? null : ord.orderId)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3.5 py-2 rounded-lg cursor-pointer whitespace-nowrap"
                    >
                      {openCredId === ord.orderId ? 'Hide Details' : isDelivered ? 'View Credentials' : 'Track Order'}
                    </button>

                    {isDelivered && (
                      <button
                        onClick={() => setReviewOrder(ord)}
                        className="bg-amber-50 hover:bg-amber-500 text-amber-700 hover:text-white border border-amber-200 text-xs font-bold px-3 py-2 rounded-lg cursor-pointer whitespace-nowrap transition-colors"
                      >
                        ★ Rate
                      </button>
                    )}

                    <a
                      href={getWhatsAppUrl(`Support needed for Order ${ord.orderId}`)}
                      target="_blank"
                      rel="noreferrer"
                      className="border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold px-3 py-2 rounded-lg whitespace-nowrap"
                    >
                      Support
                    </a>
                  </div>
                </div>

                {openCredId === ord.orderId && <CredentialSerialBox credentials={ord.credentials} />}
              </div>
            );
          })}
        </div>
      )}

      {/* অর্ডার ৪টির বেশি হলে নিচে Show All / Show Less বাটন দেখাবে */}
      {filteredOrders.length > 4 && (
        <div className="mt-5 pt-3 border-t border-gray-100 text-center">
          <button
            type="button"
            onClick={() => setShowAllOrders(!showAllOrders)}
            className="bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white text-xs font-extrabold px-5 py-2.5 rounded-full transition-colors cursor-pointer"
          >
            {showAllOrders ? '↑ Show Recent 4 Orders' : `Show All Orders (+${filteredOrders.length - 4} More) ➔`}
          </button>
        </div>
      )}

      <ReviewModal
        order={reviewOrder}
        buyerName={reviewOrder?.buyerEmail?.split('@')[0]}
        onClose={() => setReviewOrder(null)}
      />
    </div>
  );
}
