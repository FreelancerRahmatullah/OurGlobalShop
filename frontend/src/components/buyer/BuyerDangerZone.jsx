import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';

// আন্তর্জাতিক GDPR কমপ্লায়েন্স: নিজের ডাটা ডাউনলোড এবং অ্যাকাউন্ট ডিলিট করার কার্ড
export default function BuyerDangerZone({ user }) {
  const { orders, logoutUser, notify } = useStore();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleDownloadData = () => {
    const exportPayload = {
      exportedAt: new Date().toISOString(),
      platform: 'OurGlobalShop (ourglobalshop.com)',
      profile: {
        name: user?.name,
        email: user?.email,
        country: user?.country,
        address: user?.address,
        zipCode: user?.zipCode,
        referralCode: user?.referralCode,
        walletBalance: user?.walletBalance
      },
      orderHistory: orders
    };
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `OurGlobalShop_MyData_${user?.email || 'account'}.json`;
    a.click();
    notify('Your personal account data has been downloaded!', 'success');
  };

  const handleDeleteAccount = () => {
    localStorage.removeItem('ogs_user');
    localStorage.removeItem('ogs_token');
    localStorage.removeItem('ogs_cart');
    localStorage.removeItem('ogs_wishlist');
    notify('Your local session & account preferences have been cleared.', 'warning');
    logoutUser();
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-5 text-xs space-y-3">
      <div className="border-b pb-2.5">
        <h4 className="font-extrabold text-gray-900 text-sm">Data Privacy & Account Control (GDPR)</h4>
        <p className="text-[11px] text-gray-400">Export a copy of your profile & order records or deactivate your session</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={handleDownloadData}
          className="bg-gray-900 hover:bg-indigo-600 text-white font-bold px-4 py-2 rounded-lg cursor-pointer transition-colors"
        >
          📥 Download My Data (JSON)
        </button>

        {!confirmDelete ? (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="text-rose-600 hover:bg-rose-50 border border-rose-200 font-bold px-4 py-2 rounded-lg cursor-pointer"
          >
            🗑️ Deactivate Account
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-rose-600">Are you sure?</span>
            <button
              type="button"
              onClick={handleDeleteAccount}
              className="bg-rose-600 hover:bg-rose-700 text-white font-extrabold px-3 py-1.5 rounded-lg cursor-pointer"
            >
              Yes, Deactivate
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="bg-gray-100 text-gray-700 font-bold px-3 py-1.5 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
