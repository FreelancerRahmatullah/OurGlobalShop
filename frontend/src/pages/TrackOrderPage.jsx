import React, { useState } from 'react';
import { api } from '../api';
import CredentialSerialBox from '../components/buyer/CredentialSerialBox';

// লগইন ছাড়াই Order ID এবং Delivery Email দিয়ে অর্ডার ট্র্যাক করার পাবলিক পেজ
export default function TrackOrderPage({ onBack }) {
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [orderData, setOrderData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setOrderData(null);

    try {
      const res = await api.trackOrder(orderId, email);
      if (res.orderId) {
        setOrderData(res);
      } else {
        setErrorMsg(res.message || 'Order not found. Please check your Order ID & Email.');
      }
    } catch {
      setErrorMsg('Server connection failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const isDelivered = orderData?.status === 'Delivered';

  return (
    <section className="max-w-3xl mx-auto px-4 my-8 animate-fade-up">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6 sm:p-8">
        <div className="flex justify-between items-center border-b pb-4 mb-6">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">
              Real-Time Dispatch Status
            </span>
            <h1 className="text-2xl font-black text-gray-900 mt-0.5">Track Your Order</h1>
          </div>
          <button onClick={onBack} className="text-xs font-bold text-indigo-600 hover:underline cursor-pointer">
            ← Back to Store
          </button>
        </div>

        {/* ট্র্যাকিং সার্চ ফর্ম */}
        <form onSubmit={handleTrack} className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs">
          <div className="sm:col-span-5">
            <label className="block font-bold text-gray-700 mb-1">Order ID *</label>
            <input
              type="text"
              required
              value={orderId}
              onChange={(e) => setOrderId(e.target.value.toUpperCase())}
              placeholder="e.g. OGS-319503"
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 font-mono uppercase"
            />
          </div>
          <div className="sm:col-span-5">
            <label className="block font-bold text-gray-700 mb-1">Delivery Email *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="buyer@example.com"
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5"
            />
          </div>
          <div className="sm:col-span-2 flex items-end">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-darazOrange hover:bg-orange-600 text-white font-extrabold py-2.5 rounded-lg cursor-pointer shadow-xs"
            >
              {loading ? '...' : 'Track ➔'}
            </button>
          </div>
        </form>

        {errorMsg && (
          <div className="mt-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-bold">
            ⚠️ {errorMsg}
          </div>
        )}

        {/* অর্ডার পাওয়া গেলে লাইভ স্ট্যাটাস ও ক্রেডেনশিয়াল দেখাবে */}
        {orderData && (
          <div className="mt-6 pt-6 border-t border-gray-100 space-y-4 text-xs animate-fade-up">
            <div className="flex flex-wrap justify-between items-center gap-2 bg-gray-50 p-4 rounded-xl border border-gray-200">
              <div>
                <span className="text-gray-400 block text-[11px]">Service Ordered</span>
                <strong className="text-sm text-gray-900">{orderData.productTitle}</strong>
              </div>
              <span className={`px-3 py-1 rounded-full font-extrabold ${isDelivered ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>
                {orderData.status}
              </span>
            </div>

            {/* ৩-ধাপের ভিজ্যুয়াল প্রোগ্রেস বার */}
            <div className="grid grid-cols-3 gap-2 text-center font-bold text-[11px]">
              <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">✓ 1. Order Received</div>
              <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">✓ 2. Account Verified</div>
              <div className={`p-2.5 rounded-lg border ${isDelivered ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-gray-50 text-gray-400 border-gray-200'}`}>
                {isDelivered ? '✓ 3. Credentials Dispatched' : '⏳ 3. Preparing Handover'}
              </div>
            </div>

            {/* ডেলিভারি হয়ে থাকলে সরাসরি সিরিয়াল ক্রেডেনশিয়াল দেখাবে */}
            <CredentialSerialBox credentials={orderData.credentials} />
          </div>
        )}
      </div>
    </section>
  );
}
