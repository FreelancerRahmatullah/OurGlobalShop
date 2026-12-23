import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';

// কতো দিন/সময় আগে লগইন করেছে তা দেখানো এবং অজানা ডিভাইস রিমুভ করার কার্ড
export default function LoginActivityCard({ user }) {
  const { notify } = useStore();
  const [removing, setRemoving] = useState(false);

  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const browser = ua.includes('Edg')
    ? 'Microsoft Edge'
    : ua.includes('Chrome')
    ? 'Google Chrome'
    : ua.includes('Safari')
    ? 'Apple Safari'
    : 'Web Browser';
  const os = ua.includes('Windows')
    ? 'Windows PC'
    : ua.includes('Mac')
    ? 'macOS'
    : ua.includes('Android')
    ? 'Android Mobile'
    : ua.includes('iPhone')
    ? 'iPhone / iOS'
    : 'Desktop Device';

  // লগইন করার সময় সংরক্ষণ ও কতো দিন/ঘণ্টা আগে লগইন হয়েছে তা হিসাব করা
  const loginTimeKey = `ogs_login_ts_${user?.email || 'user'}`;
  let loginTs = Number(localStorage.getItem(loginTimeKey));
  if (!loginTs) {
    loginTs = Date.now();
    localStorage.setItem(loginTimeKey, String(loginTs));
  }

  const diffMins = Math.max(0, Math.floor((Date.now() - loginTs) / 60000));
  const timeAgoText =
    diffMins < 1
      ? 'Just now'
      : diffMins < 60
      ? `${diffMins} min${diffMins > 1 ? 's' : ''} ago`
      : diffMins < 1440
      ? `${Math.floor(diffMins / 60)} hour${Math.floor(diffMins / 60) > 1 ? 's' : ''} ago`
      : `${Math.floor(diffMins / 1440)} day${Math.floor(diffMins / 1440) > 1 ? 's' : ''} ago`;

  const handleSignOutOthers = async () => {
    setRemoving(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('ogs_token');
      const res = await fetch(`${apiUrl}/auth/logout-all-devices`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem('ogs_token', data.token);
      }
      localStorage.setItem(loginTimeKey, String(Date.now()));
      notify('✓ All unknown & other devices have been removed!', 'success');
    } catch {
      notify('Could not revoke other sessions right now.', 'error');
    } finally {
      setRemoving(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-5 text-xs space-y-3.5">
      <div className="flex flex-wrap justify-between items-center gap-2 border-b pb-3">
        <div>
          <h4 className="font-extrabold text-gray-900 text-sm">Active Session & Device Security</h4>
          <p className="text-[11px] text-gray-400">Monitor your login activity and remove unrecognized devices</p>
        </div>
        <button
          type="button"
          onClick={handleSignOutOthers}
          disabled={removing}
          className="bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white border border-rose-200 font-bold px-3 py-1.5 rounded-lg text-[11px] transition-colors cursor-pointer"
        >
          {removing ? 'Removing...' : '🚫 Remove Other Devices'}
        </button>
      </div>

      <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200/80 flex flex-wrap justify-between items-center gap-3">
        <div className="space-y-1">
          <div className="font-extrabold text-gray-900 flex items-center gap-2">
            <span>💻 {os} • {browser}</span>
            <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
              Active Now
            </span>
          </div>
          <div className="text-[11px] text-gray-500">
            Signed in: <strong className="text-gray-800">{timeAgoText}</strong> • Region: <strong>{user?.country || 'Global'}</strong>
          </div>
        </div>
        <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-lg">
          Current Device
        </span>
      </div>
    </div>
  );
}
