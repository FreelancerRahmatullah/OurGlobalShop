import React from 'react';

// পাসওয়ার্ড কতটা শক্তিশালী তা রিয়েল-টাইমে চেক করার সিকিউরিটি মিটার
export default function PasswordStrengthBox({ password }) {
  if (!password) return null;

  const hasLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  const score = [hasLength, hasUpper, hasNumber, hasSpecial].filter(Boolean).length;

  const strengthLabel =
    score <= 1 ? 'Weak Password' : score <= 3 ? 'Medium Security' : 'Strong & Secure';
  const barColor =
    score <= 1 ? 'bg-red-500 w-1/3' : score <= 3 ? 'bg-amber-500 w-2/3' : 'bg-emerald-500 w-full';
  const textColor =
    score <= 1 ? 'text-red-600' : score <= 3 ? 'text-amber-600' : 'text-emerald-600';

  return (
    <div className="mt-2 p-2.5 bg-gray-50 border border-gray-200 rounded-lg space-y-1.5 text-[11px]">
      <div className="flex justify-between items-center font-bold">
        <span className="text-gray-500">Password Security:</span>
        <span className={textColor}>{strengthLabel}</span>
      </div>

      {/* কালারফুল সিকিউরিটি বার */}
      <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div className={`h-full transition-all duration-300 ${barColor}`}></div>
      </div>

      {/* সিকিউরিটি চেকলিস্ট */}
      <div className="grid grid-cols-2 gap-1 text-[10px] pt-0.5 text-gray-500">
        <span className={hasLength ? 'text-emerald-600 font-bold' : ''}>
          {hasLength ? '✓' : '○'} 8+ Characters
        </span>
        <span className={hasUpper ? 'text-emerald-600 font-bold' : ''}>
          {hasUpper ? '✓' : '○'} 1 Uppercase (A-Z)
        </span>
        <span className={hasNumber ? 'text-emerald-600 font-bold' : ''}>
          {hasNumber ? '✓' : '○'} 1 Number (0-9)
        </span>
        <span className={hasSpecial ? 'text-emerald-600 font-bold' : ''}>
          {hasSpecial ? '✓' : '○'} 1 Symbol (@#$!)
        </span>
      </div>
    </div>
  );
}
