import React, { useState, useEffect } from 'react';

// প্রতিটি অর্ডারের জন্য আলাদাভাবে ফর্ম রিসেট করে ডেলিভারি দেওয়ার মোডাল
export default function DeliverAccountModal({ order, onClose, onConfirmDeliver }) {
  const [accountEmail, setAccountEmail] = useState('');
  const [accountPassword, setAccountPassword] = useState('');
  const [twoFactorKey, setTwoFactorKey] = useState('');
  const [recoveryInfo, setRecoveryInfo] = useState('');
  const [extraDetails, setExtraDetails] = useState('');

  // যখনই নতুন কোনো অর্ডার সিলেক্ট করা হবে, তখন ফর্মটি রিসেট হবে (বা এডিট করলে ওই অর্ডারের তথ্য লোড হবে)
  useEffect(() => {
    if (!order) return;

    if (order.credentials) {
      try {
        const parsed = JSON.parse(order.credentials);
        setAccountEmail(parsed['Account Email / ID'] || '');
        setAccountPassword(parsed['Account Password'] || '');
        setTwoFactorKey(parsed['2FA / Security Key'] === 'N/A' ? '' : parsed['2FA / Security Key'] || '');
        setRecoveryInfo(parsed['Recovery Email / Phone'] === 'Included in Email' ? '' : parsed['Recovery Email / Phone'] || '');
        setExtraDetails(parsed['Bank / Card / Setup Guide'] === 'Use clean residential IP' ? '' : parsed['Bank / Card / Setup Guide'] || '');
        return;
      } catch {
        // প্লেইন টেক্সট হলে নিচে গিয়ে খালি ফর্ম দেখাবে
      }
    }

    // নতুন অর্ডারের ক্ষেত্রে সব ইনপুট বক্স একদম খালি করে দেওয়া হচ্ছে
    setAccountEmail('');
    setAccountPassword('');
    setTwoFactorKey('');
    setRecoveryInfo('');
    setExtraDetails('');
  }, [order]);

  if (!order) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const structuredData = JSON.stringify({
      'Account Email / ID': accountEmail,
      'Account Password': accountPassword,
      '2FA / Security Key': twoFactorKey || 'N/A',
      'Recovery Email / Phone': recoveryInfo || 'Included in Email',
      'Bank / Card / Setup Guide': extraDetails || 'Use clean residential IP'
    });
    onConfirmDeliver(order.orderId, structuredData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-fade-up">
        
        {/* উপরের হেডার */}
        <div className="bg-[#0b1120] text-white px-6 py-4 flex justify-between items-center">
          <div>
            <span className="text-[11px] text-emerald-400 font-bold uppercase">Order: {order.orderId}</span>
            <h3 className="text-base font-extrabold">Deliver Verified Account Credentials</h3>
          </div>
          <button onClick={onClose} className="bg-white/10 hover:bg-white/20 w-8 h-8 rounded-full font-bold cursor-pointer">✕</button>
        </div>

        {/* ডেলিভারি ফর্ম */}
        <form onSubmit={handleSubmit} autoComplete="off" className="p-6 space-y-3 text-xs">
          <div className="bg-indigo-50 text-indigo-800 p-2.5 rounded-lg font-semibold">
            Service: {order.productTitle}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-gray-700 mb-1">1. Account Email / Username *</label>
              <input type="text" required value={accountEmail} onChange={(e) => setAccountEmail(e.target.value)} placeholder="user@outlook.com" className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono" />
            </div>
            <div>
              <label className="block font-bold text-gray-700 mb-1">2. Account Password *</label>
              <input type="text" required value={accountPassword} onChange={(e) => setAccountPassword(e.target.value)} placeholder="Pass#2026!" className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-gray-700 mb-1">3. 2FA / Authenticator Key</label>
              <input type="text" value={twoFactorKey} onChange={(e) => setTwoFactorKey(e.target.value)} placeholder="JBSWY3DPEHPK3PXP" className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono" />
            </div>
            <div>
              <label className="block font-bold text-gray-700 mb-1">4. Recovery Email / Phone</label>
              <input type="text" value={recoveryInfo} onChange={(e) => setRecoveryInfo(e.target.value)} placeholder="rec@gmail.com / +1202..." className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono" />
            </div>
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">5. Extra Details (Routing, Card, SSN, IP Guide)</label>
            <textarea rows="3" value={extraDetails} onChange={(e) => setExtraDetails(e.target.value)} placeholder="Routing: 103100195 | Account: 4920192 | Login with USA IP..." className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono"></textarea>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2.5 rounded-lg border border-gray-300 font-bold text-gray-600 cursor-pointer">
              Cancel
            </button>
            <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-2.5 rounded-lg shadow cursor-pointer">
              Confirm & Dispatch Credentials ✓
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
