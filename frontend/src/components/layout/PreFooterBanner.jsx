import React, { useState } from 'react';
import { api } from '../../api';
import { useContactLinks } from '../../hooks/useContactLinks';
import { useStore } from '../../context/StoreContext';

// আগে কুপন জেনারেট করা থাকলে স্পষ্ট মেসেজ ও কোড দেখানোর ব্যানার
export default function PreFooterBanner() {
  const { getWhatsAppUrl, getTelegramUrl } = useContactLinks();
  const { notify } = useStore();
  const [email, setEmail] = useState('');
  const [couponResult, setCouponResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    try {
      const data = await api.generateCoupon(email.trim());
      if (data?.code || data?.message) {
        setCouponResult(data);
        setEmail('');
      } else {
        notify('Could not generate coupon right now.', 'error');
      }
    } catch {
      notify('Server connection error. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!couponResult?.code) return;
    navigator.clipboard.writeText(couponResult.code);
    setCopied(true);
    notify('Discount code copied!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 mt-12 mb-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="space-y-2.5 text-center sm:text-left">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">
              5,000+ Active Global Clients
            </span>
            <h3 className="text-xl font-black text-gray-900">Join Our Global Community</h3>
            <p className="text-xs text-gray-500 leading-relaxed max-w-xs">
              Get real-time service updates, integration guides, and priority onboarding support on Telegram & WhatsApp.
            </p>
            <div className="pt-1 flex flex-wrap justify-center sm:justify-start gap-2">
              <a href={getTelegramUrl()} target="_blank" rel="noreferrer" className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg">
                Join Telegram ➔
              </a>
              <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg">
                WhatsApp Desk
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 shrink-0 w-full sm:w-44">
            <div className="bg-blue-600 text-white p-3 rounded-xl text-center">
              <div className="text-xs font-black">PAYPAL</div>
              <div className="text-[9px] opacity-80">Gateway Setup</div>
            </div>
            <div className="bg-emerald-600 text-white p-3 rounded-xl text-center">
              <div className="text-xs font-black">FINTECH</div>
              <div className="text-[9px] opacity-80">US Onboarding</div>
            </div>
            <div className="bg-sky-500 text-white p-3 rounded-xl text-center">
              <div className="text-xs font-black">CLOUD</div>
              <div className="text-[9px] opacity-80">API & Tools</div>
            </div>
            <div className="bg-teal-700 text-white p-3 rounded-xl text-center">
              <div className="text-xs font-black">WISE</div>
              <div className="text-[9px] opacity-80">Multi-IBAN</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6 sm:p-8 flex flex-col justify-center">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-darazOrange">First-Order Welcome Gift</span>
          <h3 className="text-xl font-black text-gray-900 mt-1">Get 10% Off Your First Order</h3>
          <p className="text-xs text-gray-500 mt-1.5 mb-4">
            Enter your email to generate a unique one-time 10% discount code for checkout.
          </p>

          {couponResult ? (
            <div className={`p-3.5 rounded-xl border flex flex-col sm:flex-row justify-between items-center gap-3 text-xs ${
              couponResult.isUsed
                ? 'bg-amber-50 border-amber-200'
                : 'bg-emerald-50 border-emerald-200'
            }`}>
              <div>
                <span className={`font-bold block ${couponResult.isUsed ? 'text-amber-800' : 'text-emerald-700'}`}>
                  {couponResult.message}
                </span>
                {couponResult.code && !couponResult.isUsed && (
                  <span className="font-mono font-black text-base text-indigo-700 tracking-wider">
                    {couponResult.code}
                  </span>
                )}
              </div>
              {couponResult.code && !couponResult.isUsed && (
                <button type="button" onClick={handleCopy} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded-lg cursor-pointer shrink-0">
                  {copied ? '✓ Copied' : 'Copy Code'}
                </button>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" className="flex-1 bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 text-xs focus:outline-none focus:border-indigo-600" />
              <button type="submit" disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-6 py-2.5 rounded-lg cursor-pointer shrink-0">
                {loading ? 'Checking...' : 'Get 10% Code ➔'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
