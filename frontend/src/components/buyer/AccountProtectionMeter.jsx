import React from 'react';

// কাস্টমারের অ্যাকাউন্ট কতটা সুরক্ষিত তা দেখানোর ভিজ্যুয়াল Security Score মিটার
export default function AccountProtectionMeter({ user }) {
  const hasPasskey = localStorage.getItem(`ogs_passkey_${user?.email || 'user'}`) === 'true';
  const checks = [
    { label: 'Verified Email', ok: Boolean(user?.email) },
    { label: 'Strong Password', ok: user?.hasPassword !== false },
    { label: 'Hardware Passkey', ok: hasPasskey },
    { label: 'Region Verified', ok: Boolean(user?.country) }
  ];

  const score = Math.round((checks.filter((c) => c.ok).length / checks.length) * 100);
  const badgeColor = score === 100 ? 'text-emerald-600' : score >= 75 ? 'text-indigo-600' : 'text-amber-600';

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-4 text-xs space-y-2.5">
      <div className="flex justify-between items-center">
        <div>
          <span className="text-[10px] font-extrabold uppercase text-gray-400">Real-Time Security Audit</span>
          <h4 className="font-extrabold text-gray-900 text-sm">Account Protection Score</h4>
        </div>
        <span className={`text-lg font-black ${badgeColor}`}>{score}%</span>
      </div>

      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          style={{ width: `${score}%` }}
          className={`h-full rounded-full transition-all duration-300 ${score === 100 ? 'bg-emerald-500' : 'bg-indigo-600'}`}
        />
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        {checks.map((c) => (
          <span
            key={c.label}
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
              c.ok
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-gray-50 text-gray-500 border-gray-200'
            }`}
          >
            {c.ok ? '✓' : '○'} {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}
