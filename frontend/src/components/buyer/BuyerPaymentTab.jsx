import React, { useState } from 'react';
import { api } from '../../api';

// প্রফেশনাল পেমেন্ট প্রেফারেন্স সেটিংস (Paddle নামের বদলে Global Cards, Apple Pay & PayPal)
export default function BuyerPaymentTab({ user, onUserUpdated }) {
  const initialPay = user?.preferredPayment?.includes('Crypto')
    ? 'Crypto (USDT / BTC)'
    : 'Global Cards, Apple Pay & PayPal';

  const [preferredPayment, setPreferredPayment] = useState(initialPay);
  const [cryptoWallet, setCryptoWallet] = useState(user?.cryptoWallet || '');
  const [savedMsg, setSavedMsg] = useState('');
  const [saving, setSaving] = useState(false);

  const paymentOptions = [
    {
      id: 'Global Cards, Apple Pay & PayPal',
      title: 'Global Cards, Apple Pay & PayPal',
      desc: 'Visa, MasterCard, Apple Pay, Google Pay & PayPal',
      badge: 'Instant'
    },
    {
      id: 'Crypto (USDT / BTC)',
      title: 'Crypto (USDT / BTC)',
      desc: 'USDT TRC20 / BEP20 & Binance Pay',
      badge: 'No Fee'
    }
  ];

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
        cryptoWallet: cryptoWallet.trim()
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

  return (
    <form onSubmit={handleSavePayment} className="bg-white rounded-xl border border-gray-200 shadow-xs p-5 sm:p-6 space-y-5 text-xs">
      <div className="border-b pb-3 flex justify-between items-center">
        <div>
          <h3 className="text-base font-extrabold text-gray-900">Default Payment Method</h3>
          <p className="text-gray-400 text-[11px]">Set your preferred checkout option (auto-fills during purchase)</p>
        </div>
        <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded">🔒 256-Bit SSL</span>
      </div>

      {savedMsg && <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-lg font-bold">{savedMsg}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {paymentOptions.map((opt) => {
          const active = preferredPayment === opt.id;
          return (
            <div
              key={opt.id}
              onClick={() => setPreferredPayment(opt.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between min-h-[105px] ${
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
        <label className="block font-bold text-gray-700 mb-1">Backup USDT (TRC20 / BEP20) Wallet Address (For Payouts & Refunds)</label>
        <input type="text" value={cryptoWallet} onChange={(e) => setCryptoWallet(e.target.value)} placeholder="e.g. TX9kLm... (TRC20 Wallet)" className="w-full sm:w-2/3 border border-gray-300 rounded-lg px-3 py-2.5 font-mono" />
      </div>

      <button type="submit" disabled={saving} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2.5 rounded-lg shadow-xs cursor-pointer">
        {saving ? 'Saving...' : 'Save Payment Preferences'}
      </button>
    </form>
  );
}
