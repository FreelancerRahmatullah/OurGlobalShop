import React, { useState, useEffect } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import RegisterFields from './auth/RegisterFields';
import ForgotPasswordForm from './auth/ForgotPasswordForm';
import TermsCheckbox from './auth/TermsCheckbox';
import { useStore } from '../context/StoreContext';
import { api } from '../api';

// Honeypot Anti-Bot Trap, Accessibility লেবেল ও ক্লিন Google OAuth সহ AuthModal
export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const { navigateTo } = useStore();
  const [isRegister, setIsRegister] = useState(false);
  const [isForgot, setIsForgot] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState(''); // অদৃশ্য Honeypot বট ফাঁদ
  const [referralCode, setReferralCode] = useState('');
  const [autoRefDetected, setAutoRefDetected] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const refFromUrl = new URLSearchParams(window.location.search).get('ref')?.trim().toUpperCase();
    const activeRef = refFromUrl || localStorage.getItem('ogs_ref_code');
    if (activeRef) {
      localStorage.setItem('ogs_ref_code', activeRef);
      setReferralCode(activeRef);
      setAutoRefDetected(true);
      if (refFromUrl) setIsRegister(true);
    }
  }, [isOpen]);

  const clearAll = () => {
    setName(''); setEmail(''); setPassword(''); setOtp(''); setWebsiteUrl('');
    setOtpSent(false); setShowPassword(false); setErrorMsg(''); setInfoMsg('');
  };

  useEffect(() => {
    if (!isOpen) { clearAll(); setIsForgot(false); }
  }, [isOpen]);

  if (!isOpen) return null;

  const openLegalDoc = (page) => { onClose(); if (navigateTo) navigateTo(page); };

  const saveSession = (data) => {
    localStorage.setItem('ogs_token', data.token);
    localStorage.setItem('ogs_user', JSON.stringify(data.user));
    localStorage.removeItem('ogs_ref_code');
    onLoginSuccess(data.user);
    clearAll();
    onClose();
  };

  const handleGoogleSuccess = async (res) => {
    if (!agreedTerms) return setErrorMsg('Please agree to the Terms & Privacy Policy first.');
    setLoading(true); setErrorMsg('');
    try {
      const ref = referralCode.trim() || localStorage.getItem('ogs_ref_code') || '';
      const data = await api.googleLogin(res.credential, ref);
      data.token ? saveSession(data) : setErrorMsg(data.message || 'Google login failed');
    } catch {
      setErrorMsg('Cannot connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(''); setInfoMsg('');
    if (websiteUrl) return setErrorMsg('Automated bot activity blocked.');
    if (!agreedTerms) return setErrorMsg('Please agree to our Terms of Service & Privacy Policy.');
    setLoading(true);
    try {
      if (!isRegister) {
        const data = await api.login({ email, password });
        data.token ? saveSession(data) : setErrorMsg(data.message || 'Invalid email or password');
      } else if (!otpSent) {
        if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
          setLoading(false);
          return setErrorMsg('Create a strong password (8+ chars, 1 uppercase, 1 number).');
        }
        const data = await api.sendOtp(email);
        data.message?.includes('sent') ? (setOtpSent(true), setInfoMsg(data.message)) : setErrorMsg(data.message || 'Failed');
      } else {
        const data = await api.register({ name, email, password, otp, referralCode: referralCode.trim().toUpperCase(), website_url: websiteUrl });
        data.token ? saveSession(data) : setErrorMsg(data.message || 'Invalid code');
      }
    } catch {
      setErrorMsg('Backend server is offline.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div onClick={() => { clearAll(); onClose(); }} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div onClick={(e) => e.stopPropagation()} className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-fade-up">
        <div className="bg-darazBlue text-white px-5 py-3.5 flex justify-between items-center">
          <div>
            <span className="text-[10px] text-orange-400 font-bold uppercase tracking-wider">OurGlobalShop Verified Portal</span>
            <h3 className="text-base font-extrabold">{isForgot ? 'Reset Password' : isRegister ? 'Create Verified Account' : 'Sign In to Dashboard'}</h3>
          </div>
          <button type="button" aria-label="Close modal" onClick={() => { clearAll(); onClose(); }} className="bg-white/10 hover:bg-white/20 text-white w-7 h-7 rounded-full font-bold cursor-pointer">✕</button>
        </div>

        <div className="p-5 space-y-3 text-xs max-h-[85vh] overflow-y-auto">
          {isForgot ? (
            <ForgotPasswordForm onBackToLogin={() => { clearAll(); setIsForgot(false); }} />
          ) : (
            <>
              {errorMsg && <div className="bg-red-50 border border-red-200 text-red-600 p-2.5 rounded-lg font-bold">{errorMsg}</div>}
              {infoMsg && <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-2.5 rounded-lg font-bold">{infoMsg}</div>}

              <div className="flex justify-center">
                <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => setErrorMsg('Google Cancelled')} theme="outline" size="large" width="340" />
              </div>

              <form onSubmit={handleSubmit} autoComplete="on" className="space-y-2.5">
                {/* অদৃশ্য Honeypot Anti-Bot ফিল্ড (মানুষ দেখবে না, শুধু বট পূরণ করবে) */}
                <input
                  type="text"
                  name="website_url"
                  tabIndex="-1"
                  autoComplete="off"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    disabled={otpSent}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@gmail.com"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 disabled:bg-gray-100"
                  />
                </div>

                {!isRegister ? (
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="font-bold text-gray-700">Password *</label>
                      <button type="button" onClick={() => { clearAll(); setIsForgot(true); }} className="text-[11px] font-bold text-indigo-600 hover:underline cursor-pointer">
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full border border-gray-300 rounded-lg pl-3 pr-10 py-2"
                      />
                      <button type="button" aria-label="Toggle password visibility" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2 text-gray-500 text-sm cursor-pointer">
                        {showPassword ? '🙈' : '👁️'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <RegisterFields
                    name={name} setName={setName}
                    password={password} setPassword={setPassword}
                    showPassword={showPassword} setShowPassword={setShowPassword}
                    referralCode={referralCode} setReferralCode={setReferralCode}
                    autoRefDetected={autoRefDetected} setAutoRefDetected={setAutoRefDetected}
                    otp={otp} setOtp={setOtp} otpSent={otpSent}
                  />
                )}

                <TermsCheckbox agreedTerms={agreedTerms} setAgreedTerms={setAgreedTerms} onOpenLegal={openLegalDoc} />

                <button type="submit" disabled={loading} className="w-full bg-darazOrange hover:bg-orange-600 text-white font-extrabold py-2.5 rounded-lg shadow-md cursor-pointer">
                  {loading ? 'Processing...' : !isRegister ? 'Sign In ➔' : !otpSent ? 'Send Gmail Verification Code ➔' : 'Verify & Create Account ✓'}
                </button>
              </form>

              <div className="text-center pt-2 border-t text-gray-600">
                {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button type="button" onClick={() => { clearAll(); setIsForgot(false); setIsRegister(!isRegister); }} className="text-darazOrange font-extrabold hover:underline cursor-pointer">
                  {isRegister ? 'Sign In' : 'Create Account'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
