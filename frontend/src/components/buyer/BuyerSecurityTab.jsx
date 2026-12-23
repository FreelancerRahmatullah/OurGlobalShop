import React, { useState } from 'react';
import PasswordStrengthBox from '../auth/PasswordStrengthBox';
import LoginActivityCard from './LoginActivityCard';
import { api } from '../../api';
import BuyerDangerZone from './BuyerDangerZone';
import BiometricLockCard from './BiometricLockCard';
import AccountProtectionMeter from './AccountProtectionMeter';

// পাসওয়ার্ড পরিবর্তন কার্ড ও নিচে আলাদা Active Session & Device Security কার্ড
export default function BuyerSecurityTab({ user, onUserUpdated }) {
  const isGoogleNoPass = user?.hasPassword === false;
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      return setStatusMsg({ type: 'error', text: 'New password and confirm password do not match!' });
    }
    if (newPassword.length < 8 || !/[A-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
      return setStatusMsg({ type: 'error', text: 'Please use a strong password (8+ chars, 1 uppercase, 1 number).' });
    }

    setLoading(true);
    setStatusMsg({ type: '', text: '' });

    try {
      const data = await api.changePassword({ currentPassword, newPassword });
      if (data.message?.includes('successfully')) {
        setStatusMsg({ type: 'success', text: `✓ ${data.message}` });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        const updated = { ...user, hasPassword: true };
        localStorage.setItem('ogs_user', JSON.stringify(updated));
        onUserUpdated && onUserUpdated(updated);
      } else {
        setStatusMsg({ type: 'error', text: data.message || 'Failed to update password' });
      }
    } catch {
      setStatusMsg({ type: 'error', text: 'Server connection error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 text-xs">
      <AccountProtectionMeter user={user} />
      {/* ১. পাসওয়ার্ড পরিবর্তন কার্ড */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-5 space-y-4">
        <div className="border-b pb-2.5">
          <h3 className="text-sm font-extrabold text-gray-900">
            {isGoogleNoPass ? 'Set Your Account Password' : 'Password & Account Security'}
          </h3>
          <p className="text-gray-400 text-[11px]">
            {isGoogleNoPass
              ? 'You signed in with Google. Set a password below so you can also log in with Email & Password.'
              : 'Manage your password and keep your account protected'}
          </p>
        </div>

        {statusMsg.text && (
          <div className={`p-2.5 rounded-lg font-bold border ${statusMsg.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-red-50 border-red-200 text-red-600'}`}>
            {statusMsg.text}
          </div>
        )}

        <form onSubmit={handlePasswordChange} className="space-y-3.5 max-w-md">
          {!isGoogleNoPass && (
            <div>
              <label className="block font-bold text-gray-700 mb-1">Current Password *</label>
              <input type="password" required value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder="••••••••" className="w-full border border-gray-300 rounded-lg px-3 py-2" />
            </div>
          )}

          <div>
            <label className="block font-bold text-gray-700 mb-1">New Strong Password *</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min 8 chars, 1 Uppercase, 1 Number"
                className="w-full border border-gray-300 rounded-lg pl-3 pr-10 py-2"
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-2 text-gray-500 cursor-pointer">
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
            <PasswordStrengthBox password={newPassword} />
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">Confirm New Password *</label>
            <input type={showPass ? 'text' : 'password'} required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter new password" className="w-full border border-gray-300 rounded-lg px-3 py-2" />
          </div>

          <button type="submit" disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2 rounded-lg cursor-pointer">
            {loading ? 'Saving...' : isGoogleNoPass ? 'Set Account Password ✓' : 'Update Password'}
          </button>
        </form>
      </div>

      {/* ২. নিচে আলাদা কার্ডে Active Session & Device Security */}
      <BiometricLockCard user={user} />
      <LoginActivityCard user={user} />
      <BuyerDangerZone user={user} />
    </div>
  );
}
