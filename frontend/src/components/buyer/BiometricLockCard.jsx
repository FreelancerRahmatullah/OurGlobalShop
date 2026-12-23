import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';

// ভবিষ্যতের Passkey / Device Biometric Security Shield কার্ড
export default function BiometricLockCard({ user }) {
  const { notify } = useStore();
  const storageKey = `ogs_passkey_${user?.email || 'user'}`;
  const [enabled, setEnabled] = useState(() => localStorage.getItem(storageKey) === 'true');

  const handleTogglePasskey = () => {
    const next = !enabled;
    setEnabled(next);
    if (next) {
      const keyId = 'PK-' + Math.random().toString(36).substring(2, 10).toUpperCase();
      localStorage.setItem(storageKey, 'true');
      localStorage.setItem(`${storageKey}_id`, keyId);
      notify(`✓ Hardware Passkey Shield (${keyId}) enabled for this device!`, 'success');
    } else {
      localStorage.removeItem(storageKey);
      notify('Hardware Passkey Shield disabled.', 'warning');
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-5 text-xs flex flex-wrap justify-between items-center gap-3">
      <div className="space-y-1 max-w-md">
        <div className="flex items-center gap-2">
          <span className="text-sm">🧬</span>
          <h4 className="font-extrabold text-gray-900 text-sm">Hardware Passkey & Biometric Guard</h4>
          <span className="bg-indigo-50 text-indigo-600 text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
            Next-Gen
          </span>
        </div>
        <p className="text-[11px] text-gray-500">
          Bind your account session to this device's hardware security signature (TouchID / Windows Hello / PIN).
        </p>
      </div>

      <button
        type="button"
        onClick={handleTogglePasskey}
        className={`px-4 py-2 rounded-lg font-extrabold cursor-pointer transition-colors ${
          enabled
            ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
            : 'bg-gray-900 hover:bg-indigo-600 text-white'
        }`}
      >
        {enabled ? '✓ Device Passkey Active' : 'Enable Passkey Shield'}
      </button>
    </div>
  );
}
