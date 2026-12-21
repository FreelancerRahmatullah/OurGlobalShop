import React, { useState } from 'react';

// কাস্টমারের ড্যাশবোর্ডে ডেলিভারি পাওয়া অ্যাকাউন্টের তথ্য সিরিয়াল অনুযায়ী দেখানোর বক্স
export default function CredentialSerialBox({ credentials }) {
  const [copiedKey, setCopiedKey] = useState('');

  if (!credentials) {
    return (
      <div className="mt-3 p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 font-semibold">
        ⏳ Verification in progress. Your account credentials will appear here in serial order shortly.
      </div>
    );
  }

  // JSON ডাটা পার্স করা হচ্ছে (পুরনো প্লেইন টেক্সট হলেও সাপোর্ট করবে)
  let parsedRows = [];
  try {
    const obj = JSON.parse(credentials);
    parsedRows = Object.entries(obj);
  } catch {
    parsedRows = [['Account Credentials', credentials]];
  }

  const copyField = (label, val) => {
    navigator.clipboard.writeText(val);
    setCopiedKey(label);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  return (
    <div className="mt-3 border border-indigo-100 rounded-xl overflow-hidden bg-white shadow-xs">
      <div className="bg-indigo-600 text-white px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider">
        ✓ Delivered Account Details (Click Copy on Any Row)
      </div>
      <div className="divide-y divide-gray-100 text-xs">
        {parsedRows.map(([label, value], idx) => (
          <div key={label} className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-gray-50">
            <div className="min-w-0">
              <span className="text-[11px] font-bold text-gray-400 block">
                0{idx + 1}. {label}
              </span>
              <span className="font-mono font-bold text-gray-900 break-all">{value}</span>
            </div>
            <button
              type="button"
              onClick={() => copyField(label, value)}
              className="bg-gray-900 hover:bg-indigo-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-md cursor-pointer shrink-0 self-start sm:self-center"
            >
              {copiedKey === label ? '✓ Copied' : 'Copy'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
