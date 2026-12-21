import React from 'react';
import { useContactLinks } from '../../hooks/useContactLinks';
import { useStore } from '../../context/StoreContext';

// ১০০% ক্র্যাশ-প্রুফ অর্ডার কনফার্মেশন বক্স
export default function OrderSuccessBox({ order, orderDetails, onClose }) {
  const { getWhatsAppUrl } = useContactLinks();
  const { formatPrice } = useStore();

  const activeOrder = order || orderDetails;
  if (!activeOrder) return null;

  const orderId = activeOrder.orderId || 'OGS-PENDING';
  const productTitle = activeOrder.productTitle || 'Verified Digital Service';
  const amount = Number(activeOrder.amount || 0);
  const paymentStatus = activeOrder.paymentStatus || 'Confirmed';

  const orderMessage = `Hello OGS! I just placed Order ${orderId} for ${productTitle} ($${amount.toFixed(2)} USD).`;

  return (
    <div className="text-center py-4 space-y-4 text-xs animate-fade-up">
      <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto shadow-xs">
        ✓
      </div>

      <div>
        <h4 className="text-xl font-black text-gray-900">Order Confirmed!</h4>
        <p className="text-gray-500 mt-1">
          Your order has been received. Track delivery status in your dashboard.
        </p>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-left space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-500">Order ID:</span>
          <strong className="font-mono text-indigo-600 font-extrabold">{orderId}</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Service:</span>
          <strong className="text-gray-900 truncate max-w-[200px]">{productTitle}</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Total Paid:</span>
          <strong className="text-darazOrange font-black">{formatPrice(amount)}</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Payment Status:</span>
          <strong className="text-emerald-600">{paymentStatus}</strong>
        </div>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
        <a
          href={getWhatsAppUrl(orderMessage)}
          target="_blank"
          rel="noreferrer"
          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-center transition-colors"
        >
          💬 Notify Support on WhatsApp
        </a>
        <button
          type="button"
          onClick={onClose}
          className="flex-1 bg-darazBlue hover:bg-slate-800 text-white font-bold py-3 rounded-xl cursor-pointer transition-colors"
        >
          Done & Close
        </button>
      </div>
    </div>
  );
}
