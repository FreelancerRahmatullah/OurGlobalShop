import React from 'react';
import PasswordStrengthBox from './PasswordStrengthBox';

// সাইন-আপের নাম, পাসওয়ার্ড স্ট্রেংথ, অটো-রেফারেল কোড ও OTP বক্স
export default function RegisterFields({
  name,
  setName,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  referralCode,
  setReferralCode,
  autoRefDetected,
  setAutoRefDetected,
  otp,
  setOtp,
  otpSent
}) {
  return (
    <>
      <div>
        <label className="block font-bold text-gray-700 mb-1">Full Name *</label>
        <input
          type="text"
          required
          disabled={otpSent}
          autoComplete="new-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Alex Morgan"
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 disabled:bg-gray-100"
        />
      </div>

      <div>
        <label className="block font-bold text-gray-700 mb-1">Password *</label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            required
            disabled={otpSent}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full border border-gray-300 rounded-lg pl-3 pr-10 py-2.5 disabled:bg-gray-100"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-800 text-sm cursor-pointer"
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        </div>
        {!otpSent && <PasswordStrengthBox password={password} />}
      </div>

      {/* অটো-রেফারেল কোড ইনপুট বক্স */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-2.5">
        <div className="flex justify-between items-center mb-1">
          <label className="font-bold text-gray-700 text-[11px]">
            🎁 Referral Code (Optional)
          </label>
          {autoRefDetected && referralCode && (
            <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
              ✓ Auto-Applied via Link
            </span>
          )}
        </div>
        <input
          type="text"
          disabled={otpSent}
          value={referralCode}
          onChange={(e) => {
            setReferralCode(e.target.value.toUpperCase());
            setAutoRefDetected(false);
          }}
          placeholder="e.g. OGS-A1B2C3"
          className="w-full border border-gray-300 bg-white rounded-lg px-3 py-2 font-mono text-xs uppercase disabled:bg-gray-100"
        />
      </div>

      {otpSent && (
        <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
          <label className="block font-extrabold text-darazBlue mb-1">
            Enter 6-Digit Gmail Verification Code *
          </label>
          <input
            type="text"
            required
            maxLength="6"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="123456"
            className="w-full border border-darazOrange rounded-lg px-3 py-2 text-center font-black text-base tracking-widest bg-white"
          />
        </div>
      )}
    </>
  );
}
