import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';

// কাস্টমারের রেফারেল কোডসহ প্রোডাক্টের ডাইরেক্ট লিংক কপি করার বাটন
export default function ShareSolutionButton({ productId }) {
  const { user, notify } = useStore();
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    const base = `${window.location.origin}/?product=${productId}`;
    const fullUrl = user?.referralCode ? `${base}&ref=${user.referralCode}` : base;
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    notify(
      user?.referralCode
        ? 'Referral product link copied! Earn 10% when friends purchase.'
        : 'Direct solution link copied to clipboard!',
      'success'
    );
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white border border-indigo-200 font-bold text-[11px] transition-colors cursor-pointer"
    >
      <span>{copied ? '✓ Link Copied!' : user?.referralCode ? '🎁 Share & Earn 10%' : '🔗 Copy Link'}</span>
    </button>
  );
}
