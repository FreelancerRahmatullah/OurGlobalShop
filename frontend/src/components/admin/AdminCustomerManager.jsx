import React, { useEffect, useState } from 'react';
import { api } from '../../api';
import { useStore } from '../../context/StoreContext';
import UserAvatar from '../common/UserAvatar';

// ২-ধাপের ইনলাইন কনফার্মেশনসহ কাস্টমার ও তার সব ডাটা রিমুভ করার ম্যানেজার
export default function AdminCustomerManager() {
  const { notify } = useStore();
  const [customers, setCustomers] = useState([]);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    api.getAdminCustomers()
      .then((data) => Array.isArray(data) && setCustomers(data))
      .catch(() => {});
  }, []);

  const handleRemoveCustomer = async (id) => {
    setDeletingId(id);
    try {
      const res = await api.deleteCustomer(id);
      if (res?.message?.toLowerCase().includes('wiped') || res?.message?.toLowerCase().includes('removed')) {
        setCustomers((prev) => prev.filter((c) => c._id !== id));
        notify('Customer and all associated database records wiped cleanly!', 'warning');
      } else {
        notify(res?.message || 'Could not remove customer.', 'error');
      }
    } catch {
      notify('Server connection error.', 'error');
    } finally {
      setDeletingId(null);
      setConfirmDeleteId(null);
    }
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs text-xs">
      <div className="border-b pb-3 mb-4">
        <h3 className="text-base font-extrabold text-gray-900">
          Registered Buyers & Refund Wallets ({customers.length})
        </h3>
        <p className="text-[11px] text-gray-400">
          View buyer profiles, saved USDT wallets, or permanently remove an account
        </p>
      </div>

      {customers.length === 0 ? (
        <p className="text-gray-400 py-8 text-center">No registered buyers found yet.</p>
      ) : (
        <div className="space-y-3">
          {customers.map((cust) => (
            <div
              key={cust._id}
              className="p-4 rounded-xl border border-gray-200 bg-gray-50 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <UserAvatar user={cust} sizeClass="w-10 h-10" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-extrabold text-gray-900 text-sm">{cust.name}</span>
                    <span className="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-2 py-0.5 rounded">
                      {cust.country || 'Global'}
                    </span>
                  </div>
                  <div className="text-gray-600 truncate">{cust.email}</div>
                  <div className="text-[11px] text-gray-500 mt-0.5">
                    Default Method: <strong className="text-gray-800">{cust.preferredPayment || 'Global Cards, Apple Pay & PayPal'}</strong>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto justify-between lg:justify-end">
                <div className="bg-white border border-gray-200 px-3 py-2 rounded-lg text-[11px]">
                  <span className="text-[9px] font-bold text-gray-400 uppercase block">Saved USDT Refund Wallet</span>
                  <span className="font-mono font-bold text-gray-700">
                    {cust.cryptoWallet || 'Not saved by buyer yet'}
                  </span>
                </div>

                {confirmDeleteId === cust._id ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={deletingId === cust._id}
                      onClick={() => handleRemoveCustomer(cust._id)}
                      className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-3 py-2 rounded-lg cursor-pointer"
                    >
                      {deletingId === cust._id ? 'Wiping...' : 'Confirm Wipe?'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="bg-gray-200 text-gray-700 font-bold px-2.5 py-2 rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(cust._id)}
                    title="Remove Buyer & Wipe All Data"
                    className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 font-bold px-3 py-2 rounded-lg cursor-pointer transition-colors"
                  >
                    🗑️ Remove
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
