import React, { useState } from 'react';
import CredentialSerialBox from './CredentialSerialBox';
import ReviewModal from './ReviewModal';
import OrderTicketModal from './OrderTicketModal';
import { useContactLinks } from '../../hooks/useContactLinks';
import { useStore } from '../../context/StoreContext';

// ১-ক্লিক Re-Order, Report Issue টিকেট সিস্টেম ও মাল্টি-কারেন্সিসহ Order History
export default function BuyerOrderList({ orders = [] }) {
  const { getWhatsAppUrl } = useContactLinks();
  const { products, formatPrice, setCheckoutProduct } = useStore();
  const [filterTab, setFilterTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openCredId, setOpenCredId] = useState(null);
  const [reviewOrder, setReviewOrder] = useState(null);
  const [ticketOrder, setTicketOrder] = useState(null);
  const [showAllOrders, setShowAllOrders] = useState(false);

  const filteredOrders = orders.filter((ord) => {
    const matchesSearch =
      ord.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.productTitle.toLowerCase().includes(searchQuery.toLowerCase());
    if (filterTab === 'In Progress') return matchesSearch && ord.status !== 'Delivered';
    if (filterTab === 'Completed') return matchesSearch && ord.status === 'Delivered';
    return matchesSearch;
  });

  const visibleOrders = showAllOrders ? filteredOrders : filteredOrders.slice(0, 4);

  // ১-ক্লিকে পুনরায় অর্ডার করার হ্যান্ডলার
  const handleReOrder = (ord) => {
    const matched = products.find(
      (p) => (p._id || p.id) === ord.productId || ord.productTitle.toLowerCase().includes(p.title.toLowerCase())
    );
    setCheckoutProduct(
      matched || {
        id: ord.productId || 'reorder-' + Date.now(),
        title: ord.productTitle,
        price: Number(ord.amount) || 50,
        category: 'Digital Solution',
        warranty: '14-Day Refund Guarantee'
      }
    );
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-5">
      <div className="mb-3.5">
        <h3 className="text-base font-extrabold text-gray-900">Order History ({filteredOrders.length})</h3>
        <p className="text-[11px] text-gray-400">Access delivered packages, re-order in 1 click, or open priority support tickets</p>
      </div>

      {/* সার্চ ও ফিল্টার ট্যাব */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-2.5 pb-3.5 border-b border-gray-100">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="🔍 Search orders by ID or service..."
          className="w-full sm:w-64 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500"
        />

        <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg text-xs font-bold">
          {['All', 'In Progress', 'Completed'].map((tab) => (
            <button
              key={tab}
              onClick={() => { setFilterTab(tab); setShowAllOrders(false); }}
              className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                filterTab === tab ? 'bg-white text-indigo-600 shadow-2xs' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {visibleOrders.length === 0 ? (
        <div className="py-10 text-center text-xs text-gray-400">
          No orders found yet. Explore our digital solutions to place your first order!
        </div>
      ) : (
        <div className="space-y-3 mt-4">
          {visibleOrders.map((ord) => {
            const isDelivered = ord.status === 'Delivered';
            const dateStr = ord.createdAt
              ? new Date(ord.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
              : 'Today';

            return (
              <div key={ord.orderId} className="border border-gray-200 rounded-xl p-3.5 hover:border-indigo-200 transition-all">
                <div className="flex flex-wrap justify-between items-center gap-2 pb-2 border-b border-gray-100 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-gray-900">Order {ord.orderId}</span>
                    <span className="text-gray-300">|</span>
                    <span className="text-gray-400">{dateStr}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-gray-900">{formatPrice(ord.amount)}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isDelivered ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {isDelivered ? 'Delivered' : 'Processing'}
                    </span>
                  </div>
                </div>

                <div className="pt-2.5 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 font-black text-xs flex items-center justify-center shrink-0">
                      OGS
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-gray-900 text-xs sm:text-sm line-clamp-1">{ord.productTitle}</h4>
                      <span className="text-[10px] text-gray-400 uppercase font-semibold block">
                        Payment: {ord.paymentMethod === 'paddle' ? 'Card / PayPal' : ord.paymentMethod}
                      </span>
                    </div>
                  </div>

                  {/* অ্যাকশন বাটন সারি */}
                  <div className="flex flex-wrap items-center gap-1.5 shrink-0 w-full md:w-auto justify-end">
                    <button
                      onClick={() => setOpenCredId(openCredId === ord.orderId ? null : ord.orderId)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                    >
                      {openCredId === ord.orderId ? 'Hide' : isDelivered ? 'View Details' : 'Track'}
                    </button>

                    {isDelivered && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleReOrder(ord)}
                          className="bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 text-[11px] font-bold px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors"
                        >
                          🔄 Re-Order
                        </button>
                        <button
                          onClick={() => setReviewOrder(ord)}
                          className="bg-amber-50 hover:bg-amber-500 text-amber-700 hover:text-white border border-amber-200 text-[11px] font-bold px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors"
                        >
                          ★ Rate
                        </button>
                      </>
                    )}

                    <button
                      onClick={() => setTicketOrder(ord)}
                      className="bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white border border-rose-200 text-[11px] font-bold px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors"
                    >
                      🛠️ Report Issue
                    </button>

                    <a
                      href={getWhatsAppUrl(`Support needed for Order ${ord.orderId}`)}
                      target="_blank"
                      rel="noreferrer"
                      className="border border-gray-200 hover:bg-gray-50 text-gray-700 text-[11px] font-bold px-2.5 py-1.5 rounded-lg"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>

                {openCredId === ord.orderId && <CredentialSerialBox credentials={ord.credentials} />}
              </div>
            );
          })}
        </div>
      )}

      {filteredOrders.length > 4 && (
        <div className="mt-4 pt-3 border-t border-gray-100 text-center">
          <button
            type="button"
            onClick={() => setShowAllOrders(!showAllOrders)}
            className="bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white text-xs font-extrabold px-5 py-2 rounded-full transition-colors cursor-pointer"
          >
            {showAllOrders ? '↑ Show Recent 4 Orders' : `Show All Orders (+${filteredOrders.length - 4} More) ➔`}
          </button>
        </div>
      )}

      <ReviewModal order={reviewOrder} buyerName={reviewOrder?.buyerEmail?.split('@')[0]} onClose={() => setReviewOrder(null)} />
      <OrderTicketModal order={ticketOrder} onClose={() => setTicketOrder(null)} />
    </div>
  );
}
