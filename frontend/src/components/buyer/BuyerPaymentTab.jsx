import React, { useState } from 'react';
import { api } from '../../api';
import { openStyledInvoice } from '../../utils/printInvoice';

// বায়ারের ডিফল্ট পেমেন্ট মেথড সেভ (যা চেকআউটে অটো-সিলেক্ট হবে) এবং অফিসিয়াল ইনভয়েস রিসিট পেজ
export default function BuyerPaymentTab({ user, orders = [], onUserUpdated }) {
  const [preferredPayment, setPreferredPayment] = useState(user.preferredPayment || 'Paddle Global Checkout');
  const [cryptoWallet, setCryptoWallet] = useState(user.cryptoWallet || '');
  const [savedMsg, setSavedMsg] = useState('');
  const [saving, setSaving] = useState(false);

  const paymentOptions = [
    { id: 'Paddle Global Checkout', title: 'Paddle Global Checkout', desc: 'Visa, MasterCard, Apple Pay, PayPal', badge: 'Instant' },
    { id: 'Pay on Delivery (COD)', title: 'Pay on Delivery (COD)', desc: 'Verify account proof first, then pay', badge: 'Zero Risk' },
    { id: 'Crypto (USDT / BTC)', title: 'Crypto (USDT / BTC)', desc: 'USDT TRC20 / BEP20 & Binance Pay', badge: 'No Fee' }
  ];

  // পেমেন্ট প্রেফারেন্স সেভ করা হচ্ছে (চেকআউটে অটোমেটিক সিলেক্ট হবে)
  const handleSavePayment = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    try {
      const data = await api.updateProfile({
        name: user.name,
        country: user.country,
        contactHandle: user.contactHandle,
        preferredPayment,
        cryptoWallet
      });
      if (data.user) {
        localStorage.setItem('ogs_user', JSON.stringify(data.user));
        if (onUserUpdated) onUserUpdated(data.user);
        setSavedMsg('✓ Saved! This method will now auto-select at Checkout.');
      }
    } catch {
      setSavedMsg('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  // অফিসিয়াল ইনভয়েস রিসিট প্রিন্ট বা PDF সেভ করার ফাংশন
  const handlePrintInvoice = (ord) => {
    const win = window.open('', '_blank', 'width=700,height=600');
    win.document.write(`
      <html><head><title>Invoice ${ord.orderId}</title></head>
      <body style="font-family:sans-serif;padding:40px;color:#111;">
        <h2 style="color:#001430;">OurGlobalService — Official Invoice</h2>
        <p><strong>Domain:</strong> ourglobalservice.com</p><hr/>
        <p><strong>Invoice ID:</strong> ${ord.orderId}</p>
        <p><strong>Customer:</strong> ${user.name} (${user.email})</p>
        <p><strong>Service:</strong> ${ord.productTitle}</p>
        <p><strong>Payment Method:</strong> ${ord.paymentMethod.toUpperCase()}</p>
        <p><strong>Order Status:</strong> ${ord.status}</p>
        <h3>Total Paid: $${Number(ord.amount).toFixed(2)} USD</h3>
        <script>window.print();</script>
      </body></html>
    `);
    win.document.close();
  };

  return (
    <div className="space-y-6 text-xs">
      <form onSubmit={handleSavePayment} className="bg-white rounded-xl border border-gray-200 shadow-xs p-6 space-y-5">
        <div className="border-b pb-3 flex justify-between items-center">
          <div>
            <h3 className="text-base font-extrabold text-gray-900">Payment Methods & Billing</h3>
            <p className="text-gray-400 text-[11px]">Set your default checkout preference (auto-fills during purchase)</p>
          </div>
          <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded">🔒 256-Bit SSL</span>
        </div>

        {savedMsg && <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-lg font-bold">{savedMsg}</div>}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {paymentOptions.map((opt) => {
            const active = preferredPayment === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => setPreferredPayment(opt.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between min-h-[115px] ${
                  active ? 'border-indigo-600 bg-indigo-50/60 ring-1 ring-indigo-600' : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex justify-between items-center gap-2 mb-2">
                  <span className={`text-[11px] font-extrabold ${active ? 'text-indigo-600' : 'text-gray-400'}`}>
                    {active ? '✓ Active Default' : 'Select'}
                  </span>
                  <span className="text-[10px] font-bold bg-white border px-2 py-0.5 rounded text-gray-600">{opt.badge}</span>
                </div>
                <div>
                  <div className="font-extrabold text-gray-900 text-sm mb-1">{opt.title}</div>
                  <p className="text-[11px] text-gray-500">{opt.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div>
          <label className="block font-bold text-gray-700 mb-1">Backup USDT (TRC20 / BEP20) Wallet Address (For Instant Refunds)</label>
          <input type="text" value={cryptoWallet} onChange={(e) => setCryptoWallet(e.target.value)} placeholder="e.g. TX9kLm... (TRC20 Wallet)" className="w-full sm:w-2/3 border border-gray-300 rounded-lg px-3 py-2.5 font-mono" />
        </div>

        <button type="submit" disabled={saving} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2.5 rounded-lg shadow-xs cursor-pointer">
          {saving ? 'Saving...' : 'Save Payment Preferences'}
        </button>
      </form>

      {/* অফিসিয়াল ইনভয়েস ও বিলিং হিস্ট্রি টেবিল */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h4 className="font-extrabold text-gray-900 text-sm">Billing & Official Invoices</h4>
        </div>
        {orders.length === 0 ? (
          <p className="p-6 text-center text-gray-400">No transactions recorded yet.</p>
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
                  <tr key={ord.orderId}>
                    <td className="py-3 px-5 font-bold text-gray-900">{ord.orderId}</td>
                    <td className="py-3 px-4 truncate max-w-[180px]">{ord.productTitle}</td>
                    <td className="py-3 px-4 uppercase font-semibold text-gray-500">{ord.paymentMethod}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${ord.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        {ord.status || 'Pending'}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-extrabold text-gray-900">${Number(ord.amount).toFixed(2)}</td>
                    <td className="py-3 px-5 text-right">
                      <button onClick={() => openStyledInvoice(ord, user)} className="bg-gray-100 hover:bg-indigo-600 hover:text-white text-gray-700 font-bold px-3 py-1 rounded cursor-pointer">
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
    </div>
  );
}
