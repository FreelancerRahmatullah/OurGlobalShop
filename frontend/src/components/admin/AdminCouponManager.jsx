import React, { useEffect, useState } from 'react';
import { api } from '../../api';

// অ্যাডমিন নিজে অফার কুপন কোড তৈরি ও ম্যানেজ করার কম্পোনেন্ট
export default function AdminCouponManager() {
  const [coupons, setCoupons] = useState([]);
  const [code, setCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(15);
  const [maxUses, setMaxUses] = useState(50);

  const loadCoupons = () => {
    api.getAdminCoupons().then((data) => Array.isArray(data) && setCoupons(data)).catch(() => {});
  };

  useEffect(() => { loadCoupons(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    const res = await api.createAdminCoupon({ code, discountPercent, maxUses });
    if (res._id) {
      setCode('');
      loadCoupons();
    } else {
      alert(res.message || 'Failed to create coupon');
    }
  };

  const handleDelete = async (id) => {
    await api.deleteAdminCoupon(id);
    setCoupons(coupons.filter((c) => c._id !== id));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
      {/* বাম পাশে: নতুন অফার কুপন তৈরি ফর্ম */}
      <form onSubmit={handleCreate} className="lg:col-span-4 bg-white p-5 rounded-xl border border-gray-200 shadow-xs space-y-3 h-fit">
        <h3 className="text-sm font-extrabold text-gray-900 border-b pb-2">+ Create Offer Coupon</h3>
        <div>
          <label className="block font-bold text-gray-700 mb-1">Custom Promo Code *</label>
          <input
            type="text"
            required
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="e.g. SAVE20 or VIP25"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono uppercase"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block font-bold text-gray-700 mb-1">Discount (%) *</label>
            <input type="number" min="1" max="90" required value={discountPercent} onChange={(e) => setDiscountPercent(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block font-bold text-gray-700 mb-1">Max Uses *</label>
            <input type="number" min="1" required value={maxUses} onChange={(e) => setMaxUses(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2" />
          </div>
        </div>
        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg cursor-pointer">
          Publish Offer Coupon ➔
        </button>
      </form>

      {/* ডান পাশে: সব কুপন লিস্ট */}
      <div className="lg:col-span-8 bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
        <h3 className="text-sm font-extrabold text-gray-900 border-b pb-2 mb-4">Active & User Coupons ({coupons.length})</h3>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {coupons.map((c) => (
            <div key={c._id} className="flex items-center justify-between p-3 bg-gray-50 border rounded-lg">
              <div>
                <span className="font-mono font-black text-indigo-700 text-sm mr-2">{c.code}</span>
                <span className="bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded text-[10px]">
                  {c.discountPercent}% OFF
                </span>
                <div className="text-[11px] text-gray-500 mt-1">
                  {c.isAdminOffer ? `Admin Public Offer • Used: ${c.usedCount}/${c.maxUses}` : `Locked to: ${c.email} • ${c.isUsed ? 'Used' : 'Unused'}`}
                </div>
              </div>
              <button onClick={() => handleDelete(c._id)} className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer">
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
