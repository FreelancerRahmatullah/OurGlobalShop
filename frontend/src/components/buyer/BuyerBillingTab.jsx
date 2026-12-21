import React from 'react';
import { openStyledInvoice } from '../../utils/printInvoice';
import { useStore } from '../../context/StoreContext';

// আলাদা সাইডবার ট্যাবের জন্য অফিসিয়াল ইনভয়েস ও বিলিং হিস্ট্রি পেজ
export default function BuyerBillingTab({ user, orders = [] }) {
  const { formatPrice } = useStore();

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden text-xs">
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
        <div>
          <h4 className="font-extrabold text-gray-900 text-sm">Billing & Official Invoices</h4>
          <p className="text-[11px] text-gray-400">Download or print official PDF receipts for your orders</p>
        </div>
        <span className="bg-indigo-50 text-indigo-600 font-bold px-2.5 py-1 rounded text-[11px]">
          {orders.length} Receipts
        </span>
      </div>

      {orders.length === 0 ? (
        <p className="p-8 text-center text-gray-400">No transactions recorded yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-400 font-semibold border-b border-gray-100">
              <tr>
                <th className="py-3 px-5">Invoice ID</th>
                <th className="py-3 px-4">Service</th>
                <th className="py-3 px-4">Method</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-5 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {orders.map((ord) => (
                <tr key={ord.orderId} className="hover:bg-gray-50/70">
                  <td className="py-3 px-5 font-mono font-bold text-indigo-600">{ord.orderId}</td>
                  <td className="py-3 px-4 truncate max-w-[200px] font-medium">{ord.productTitle}</td>
                  <td className="py-3 px-4 uppercase font-semibold text-gray-500">
                    {ord.paymentMethod === 'paddle' ? 'Card / PayPal' : ord.paymentMethod}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${ord.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {ord.status || 'Pending'}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-extrabold text-gray-900">{formatPrice(ord.amount)}</td>
                  <td className="py-3 px-5 text-right">
                    <button
                      onClick={() => openStyledInvoice(ord, user)}
                      className="bg-darazBlue hover:bg-indigo-600 text-white font-bold px-3 py-1 rounded cursor-pointer transition-colors"
                    >
                      📄 Invoice
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
