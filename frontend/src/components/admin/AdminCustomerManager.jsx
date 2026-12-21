import React, { useEffect, useState } from 'react';
import { api } from '../../api';
import UserAvatar from '../common/UserAvatar';

// অ্যাডমিন প্যানেলের Customers ট্যাবে কাস্টমারের সেভ করা USDT Wallet ও Payment Preference দেখানোর কম্পোনেন্ট
export default function AdminCustomerManager() {
  const [customers, setCustomers] = useState([]);
  const [copiedId, setCopiedId] = useState('');

  useEffect(() => {
    api.getAllCustomers()
      .then((data) => {
        if (Array.isArray(data)) setCustomers(data);
      })
      .catch(() => {});
  }, []);

  const handleCopyWallet = (id, wallet) => {
    navigator.clipboard.writeText(wallet);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 1800);
  };

  return (
    <div className="bg-white p-5 sm:p-6 rounded-xl border border-gray-200 shadow-xs text-xs">
      <div className="border-b pb-3 mb-4 flex justify-between items-center">
        <div>
          <h3 className="text-base font-extrabold text-gray-900">
            Registered Buyers & Refund Wallets ({customers.length})
          </h3>
          <p className="text-[11px] text-gray-400">
            View buyer profiles, preferred payment methods, and saved USDT refund wallets
          </p>
        </div>
      </div>

      {customers.length === 0 ? (
        <p className="text-gray-400 py-8 text-center">No registered customers found yet.</p>
      ) : (
        <div className="space-y-3">
          {customers.map((cust) => {
            const cid = cust._id || cust.email;
            return (
              <div
                key={cid}
                className="p-4 rounded-xl border border-gray-200 bg-gray-50 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4"
              >
                {/* বাম পাশে: কাস্টমারের নাম, ইমেইল, দেশ ও পেমেন্ট প্রেফারেন্স */}
                <div className="flex items-center gap-3 min-w-0">
                  <UserAvatar user={cust} sizeClass="w-10 h-10" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-gray-900 text-sm truncate">{cust.name}</span>
                      <span className="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-2 py-0.5 rounded">
                        {cust.country || 'Global'}
                      </span>
                    </div>
                    <div className="text-gray-500 truncate">{cust.email}</div>
                    <div className="text-[11px] text-gray-600 mt-0.5">
                      Default Method: <strong>{cust.preferredPayment || 'Paddle Global Checkout'}</strong>
                      {cust.contactHandle && ` • Contact: ${cust.contactHandle}`}
                    </div>
                  </div>
                </div>

                {/* ডান পাশে: কাস্টমারের সেভ করা USDT Wallet Address ও Copy বাটন */}
                <div className="w-full lg:w-auto bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-gray-400 uppercase block">
                      Saved USDT Refund Wallet
                    </span>
                    {cust.cryptoWallet ? (
                      <span className="font-mono font-bold text-emerald-700 break-all">
                        {cust.cryptoWallet}
                      </span>
                    ) : (
                      <span className="text-gray-400 italic">Not saved by buyer yet</span>
                    )}
                  </div>

                  {cust.cryptoWallet && (
                    <button
                      type="button"
                      onClick={() => handleCopyWallet(cid, cust.cryptoWallet)}
                      className="bg-gray-900 hover:bg-indigo-600 text-white text-[10px] font-bold px-3 py-1.5 rounded cursor-pointer shrink-0"
                    >
                      {copiedId === cid ? '✓ Copied' : 'Copy'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
