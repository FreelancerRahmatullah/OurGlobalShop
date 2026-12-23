import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';

// Show/Hide প্রাইভেসি টগল এবং One-Click Copy সহ ক্রেডেনশিয়াল বক্স
export default function CredentialSerialBox({ credentials }) {
  const { notify } = useStore();
  const [revealed, setRevealed] = useState(true);
  const [copied, setCopied] = useState(false);

  if (!credentials) {
    return (
      <div className="mt-3 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-semibold">
        ⏳ Your package is being prepared. You will receive an email & dashboard notification shortly.
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(credentials);
    setCopied(true);
    notify('Credentials & setup details copied!', 'success');
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="mt-3 p-3.5 rounded-xl bg-slate-900 text-gray-100 border border-slate-700 space-y-2 text-xs animate-fade-up">
      <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-2">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">
          ✓ Delivered Digital Package & Setup Credentials
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRevealed(!revealed)}
            className="bg-slate-800 hover:bg-slate-700 text-gray-200 font-bold px-2.5 py-1 rounded text-[10px] cursor-pointer"
          >
            {revealed ? '🙈 Hide' : '👁️ Reveal'}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-2.5 py-1 rounded text-[10px] cursor-pointer"
          >
            {copied ? '✓ Copied!' : '📋 Copy All'}
          </button>
        </div>
      </div>

      <pre
        className={`font-mono text-[11px] whitespace-pre-wrap break-all leading-relaxed transition-all ${
          revealed ? 'text-emerald-300' : 'blur-xs select-none text-gray-500'
        }`}
      >
        {credentials}
      </pre>
    </div>
  );
}
