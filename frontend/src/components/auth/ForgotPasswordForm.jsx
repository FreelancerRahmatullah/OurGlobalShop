import React, { useState } from 'react';
import PasswordStrengthBox from './PasswordStrengthBox';
import { api } from '../../api';
import { useStore } from '../../context/StoreContext';

// সাধারণ alert() ছাড়া প্রফেশনাল নোটিফিকেশনসহ পাসওয়ার্ড রিসেট ফর্ম
export default function ForgotPasswordForm({ onBackToLogin }) {
  const { notify } = useStore();
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });

  const handleSendCode = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ type: '', text: '' });
    try {
      const res = await api.sendForgotOtp(email);
      if (res.message?.includes('sent')) {
        setStep(2);
        setMsg({ type: 'success', text: res.message });
      } else {
        setMsg({ type: 'error', text: res.message || 'Email not found' });
      }
    } catch {
      setMsg({ type: 'error', text: 'Server connection failed' });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    if (newPassword.length < 8 || !/[A-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
      return setMsg({ type: 'error', text: 'Create a strong password (8+ chars, 1 uppercase, 1 number).' });
    }
    setLoading(true);
    try {
      const res = await api.resetForgottenPassword({ email, otp, newPassword });
      if (res.message?.includes('successful')) {
        notify(res.message, 'success');
        onBackToLogin();
      } else {
        setMsg({ type: 'error', text: res.message || 'Invalid code' });
      }
    } catch {
      setMsg({ type: 'error', text: 'Reset failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3 text-xs">
      {msg.text && (
        <div className={`p-3 rounded-lg font-bold border ${msg.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-red-50 border-red-200 text-red-600'}`}>
          {msg.text}
        </div>
      )}

      {step === 1 ? (
        <form onSubmit={handleSendCode} className="space-y-3">
          <p className="text-gray-500">Enter your registered Gmail address to receive a 6-digit password reset code.</p>
          <div>
            <label className="block font-bold text-gray-700 mb-1">Registered Email *</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@gmail.com" className="w-full border border-gray-300 rounded-lg px-3 py-2.5" />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-darazOrange hover:bg-orange-600 text-white font-extrabold py-3 rounded-lg cursor-pointer">
            {loading ? 'Sending Code...' : 'Send Reset Code ➔'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleReset} className="space-y-3">
          <div>
            <label className="block font-bold text-gray-700 mb-1">6-Digit Gmail Reset Code *</label>
            <input type="text" required maxLength="6" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="123456" className="w-full border border-darazOrange rounded-lg px-3 py-2 text-center font-black text-base tracking-widest" />
          </div>
          <div>
            <label className="block font-bold text-gray-700 mb-1">New Strong Password *</label>
            <div className="relative">
              <input type={showPass ? 'text' : 'password'} required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="••••••••" className="w-full border border-gray-300 rounded-lg pl-3 pr-10 py-2.5" />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-2.5 text-gray-500 cursor-pointer">{showPass ? '🙈' : '👁️'}</button>
            </div>
            <PasswordStrengthBox password={newPassword} />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-lg cursor-pointer">
            {loading ? 'Updating...' : 'Save New Password ✓'}
          </button>
        </form>
      )}

      <div className="text-center pt-2 border-t">
        <button type="button" onClick={onBackToLogin} className="text-indigo-600 font-bold hover:underline cursor-pointer">
          ← Back to Sign In
        </button>
      </div>
    </div>
  );
}
