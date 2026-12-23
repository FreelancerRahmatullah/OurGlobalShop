import React, { useState } from 'react';
import { api } from '../../api';
import { useStore } from '../../context/StoreContext';

// সেভ করার পর লকড ভিউ ও ভুল হলে পরিবর্তন করার জন্য ✏️ Edit বাটনসহ Payment Methods ট্যাব
export default function BuyerPaymentTab({ user, onUserUpdated }) {
  const { notify } = useStore();
  const [defaultMethod, setDefaultMethod] = useState(
    user?.preferredPayment || 'Global Cards, Apple Pay & PayPal'
  );
  const [cryptoWallet, setCryptoWallet] = useState(user?.cryptoWallet || '');
  const [isEditing, setIsEditing] = useState(!user?.cryptoWallet);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updatedUser = await api.updateProfile({
        preferredPayment: defaultMethod,
        cryptoWallet: cryptoWallet.trim()
      });
      if (updatedUser?.email) {
        localStorage.setItem('ogs_user', JSON.stringify(updatedUser));
        onUserUpdated && onUserUpdated(updatedUser);
      }
      setIsEditing(false);
      notify('✓ Payment preferences saved securely!', 'success');
    } catch {
      notify('Could not save payment settings. Try again.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const methods = [
    { id: 'Global Cards, Apple Pay & PayPal', title: 'Global Cards, Apple Pay & PayPal', sub: 'Visa, MasterCard, Apple Pay, Google Pay & PayPal', tag: 'Instant' },
    { id: 'Crypto (USDT / BTC)', title: 'Crypto (USDT / BTC)', sub: 'USDT TRC20 / BEP20 & Binance Pay', tag: 'No Fee' }
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-5 text-xs space-y-4">
      <div className="flex flex-wrap justify-between items-center gap-2 border-b border-gray-100 pb-3">
        <div>
          <h3 className="text-base font-extrabold text-gray-900">Default Payment Method</h3>
          <p className="text-[11px] text-gray-400">Set your preferred checkout option & backup refund wallet</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="bg-indigo-50 text-indigo-600 border border-indigo-200 text-[10px] font-bold px-2.5 py-1 rounded-lg">
            🔒 256-Bit SSL
          </span>
          {!isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="bg-gray-900 hover:bg-indigo-600 text-white font-bold px-3 py-1.5 rounded-lg text-[11px] cursor-pointer transition-colors"
            >
              ✏️ Edit
            </button>
          )}
        </div>
      </div>

      {/* ১. সেভ করা অবস্থায় লকড প্রিমিয়াম কার্ড ভিউ */}
      {!isEditing ? (
        <div className="space-y-3 animate-fade-up">
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 flex flex-wrap justify-between items-center gap-3">
            <div>
              <span className="text-[10px] font-extrabold uppercase text-emerald-700 block">
                ✓ Saved Default Checkout Method
              </span>
              <span className="text-sm font-black text-gray-900 mt-0.5 block">{defaultMethod}</span>
            </div>
            <span className="bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
              Active & Saved
            </span>
          </div>

          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 flex flex-wrap justify-between items-center gap-3">
            <div className="min-w-0 flex-1">
              <span className="text-[10px] font-extrabold uppercase text-gray-400 block">
                Saved Backup USDT (TRC20 / BEP20) Wallet Address
              </span>
              <span className="font-mono font-bold text-gray-900 text-xs break-all mt-0.5 block">
                {cryptoWallet || 'No backup wallet saved yet'}
              </span>
            </div>

            {cryptoWallet && (
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(cryptoWallet);
                  notify('Wallet address copied!', 'success');
                }}
                className="bg-white hover:bg-gray-100 border border-gray-300 text-gray-800 font-bold px-3 py-1.5 rounded-lg text-[11px] cursor-pointer shrink-0"
              >
                📋 Copy
              </button>
            )}
          </div>
        </div>
      ) : (
        /* ২. এডিট ও সেভ করার ফর্ম ভিউ */
        <form onSubmit={handleSave} className="space-y-4 animate-fade-up">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {methods.map((m) => {
              const selected = defaultMethod === m.id;
              return (
                <div
                  key={m.id}
                  onClick={() => setDefaultMethod(m.id)}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    selected ? 'border-indigo-600 bg-indigo-50/40' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1.5">
                    <span className={`text-[10px] font-extrabold ${selected ? 'text-indigo-600' : 'text-gray-400'}`}>
                      {selected ? '✓ Active Default' : 'Select'}
                    </span>
                    <span className="text-[10px] font-bold bg-white border border-gray-200 px-2 py-0.5 rounded">
                      {m.tag}
                    </span>
                  </div>
                  <div className="font-extrabold text-gray-900 text-sm">{m.title}</div>
                  <div className="text-[11px] text-gray-500 mt-0.5">{m.sub}</div>
                </div>
              );
            })}
          </div>

          <div className="max-w-lg">
            <label className="block font-bold text-gray-700 mb-1">
              Backup USDT (TRC20 / BEP20) Wallet Address (For Payouts & Refunds)
            </label>
            <input
              type="text"
              value={cryptoWallet}
              onChange={(e) => setCryptoWallet(e.target.value)}
              placeholder="e.g., TX9aBcDeFgHiJkLmNoPqRsTuVwXyZ12345"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono text-xs focus:outline-none focus:border-indigo-600"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={saving}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold px-5 py-2.5 rounded-lg cursor-pointer"
            >
              {saving ? 'Saving...' : '✓ Save Payment Preferences'}
            </button>
            {user?.cryptoWallet && (
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-4 py-2.5 rounded-lg cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
