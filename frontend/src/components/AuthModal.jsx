import React, { useState, useEffect } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import PasswordStrengthBox from './auth/PasswordStrengthBox';
import ForgotPasswordForm from './auth/ForgotPasswordForm';
import { api } from '../api';

// সম্পূর্ণ AuthModal: Auto-Clear, Eye Toggle, Password Strength Meter এবং Forgot Password সহ
export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [isForgot, setIsForgot] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  // পপআপ বন্ধ বা মোড পরিবর্তন হলে সব পুরনো ডাটা পরিষ্কার হবে
  const clearAllFields = () => {
    setName('');
    setEmail('');
    setPassword('');
    setOtp('');
    setOtpSent(false);
    setShowPassword(false);
    setErrorMsg('');
    setInfoMsg('');
  };

  useEffect(() => {
    if (!isOpen) {
      clearAllFields();
      setIsForgot(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const saveSession = (data) => {
    localStorage.setItem('ogs_token', data.token);
    localStorage.setItem('ogs_user', JSON.stringify(data.user));
    onLoginSuccess(data.user);
    clearAllFields();
    onClose();
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setLoading(true);
    setErrorMsg('');
    try {
      const data = await api.googleLogin(credentialResponse.credential);
      if (data.token) saveSession(data);
      else setErrorMsg(data.message || 'Google login failed');
    } catch {
      setErrorMsg('Cannot connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setInfoMsg('');

    try {
      if (!isRegister) {
        const data = await api.login({ email, password });
        if (data.token) saveSession(data);
        else setErrorMsg(data.message || 'Invalid email or password');
      } else if (!otpSent) {
        if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
          setLoading(false);
          return setErrorMsg('Please create a strong password (8+ chars, 1 uppercase, 1 number).');
        }
        const data = await api.sendOtp(email);
        if (data.message?.includes('sent')) {
          setOtpSent(true);
          setInfoMsg(data.message);
        } else {
          setErrorMsg(data.message || 'Failed to send code');
        }
      } else {
        const data = await api.register({ name, email, password, otp });
        if (data.token) saveSession(data);
        else setErrorMsg(data.message || 'Invalid verification code');
      }
    } catch {
      setErrorMsg('Backend server is offline. Please start backend.');
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    clearAllFields();
    setIsForgot(false);
    setIsRegister(!isRegister);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-fade-up">
        <div className="bg-darazBlue text-white px-6 py-4 flex justify-between items-center">
          <div>
            <span className="text-[11px] text-orange-400 font-bold uppercase tracking-wider">OurGlobalService Verified Portal</span>
            <h3 className="text-lg font-extrabold">
              {isForgot ? 'Reset Forgotten Password' : isRegister ? 'Create Verified Account' : 'Sign In to Dashboard'}
            </h3>
          </div>
          <button onClick={() => { clearAllFields(); onClose(); }} className="bg-white/10 hover:bg-white/20 text-white w-8 h-8 rounded-full font-bold cursor-pointer">✕</button>
        </div>

        <div className="p-6 space-y-4 text-xs max-h-[85vh] overflow-y-auto">
          {/* যদি Forgot Password মোড চালু থাকে */}
          {isForgot ? (
            <ForgotPasswordForm
              onBackToLogin={() => {
                clearAllFields();
                setIsForgot(false);
              }}
            />
          ) : (
            <>
              {errorMsg && <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg font-bold">{errorMsg}</div>}
              {infoMsg && <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-lg font-bold">{infoMsg}</div>}

              <div className="flex justify-center">
                <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => setErrorMsg('Google Sign-In Cancelled')} theme="outline" size="large" width="340" />
              </div>

              <div className="relative flex items-center justify-center">
                <span className="border-t border-gray-200 w-full"></span>
                <span className="bg-white px-3 text-[10px] text-gray-400 font-bold uppercase whitespace-nowrap">Or with Email Verification</span>
                <span className="border-t border-gray-200 w-full"></span>
              </div>

              <form onSubmit={handleSubmit} autoComplete="off" className="space-y-3">
                {isRegister && (
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">Full Name *</label>
                    <input type="text" required disabled={otpSent} autoComplete="new-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Morgan" className="w-full border border-gray-300 rounded-lg px-3 py-2.5 disabled:bg-gray-100" />
                  </div>
                )}

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Email Address *</label>
                  <input type="email" required disabled={otpSent} autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@gmail.com" className="w-full border border-gray-300 rounded-lg px-3 py-2.5 disabled:bg-gray-100" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="font-bold text-gray-700">Password *</label>
                    {!isRegister && (
                      <button
                        type="button"
                        onClick={() => {
                          clearAllFields();
                          setIsForgot(true);
                        }}
                        className="text-[11px] font-bold text-indigo-600 hover:underline cursor-pointer"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>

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
                      title={showPassword ? 'Hide Password' : 'Show Password'}
                      className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-800 text-sm cursor-pointer"
                    >
                      {showPassword ? '🙈' : '👁️'}
                    </button>
                  </div>

                  {isRegister && !otpSent && <PasswordStrengthBox password={password} />}
                </div>

                {isRegister && otpSent && (
                  <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
                    <label className="block font-extrabold text-darazBlue mb-1">Enter 6-Digit Gmail Verification Code *</label>
                    <input type="text" required maxLength="6" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="123456" className="w-full border border-darazOrange rounded-lg px-3 py-2 text-center font-black text-base tracking-widest bg-white" />
                  </div>
                )}

                <button type="submit" disabled={loading} className="w-full bg-darazOrange hover:bg-orange-600 text-white font-extrabold py-3 rounded-lg shadow-md cursor-pointer transition-colors">
                  {loading ? 'Processing...' : !isRegister ? 'Sign In ➔' : !otpSent ? 'Send Gmail Verification Code ➔' : 'Verify Code & Create Account ✓'}
                </button>
              </form>

              <div className="text-center pt-2 border-t text-gray-600">
                {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button type="button" onClick={switchMode} className="text-darazOrange font-extrabold hover:underline cursor-pointer">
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
