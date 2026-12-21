import React from 'react';

// Terms of Service, Privacy Policy ও Refund Policy পড়ার লিংক এবং চেকবক্স
export default function TermsCheckbox({ agreedTerms, setAgreedTerms, onOpenLegal }) {
  return (
    <label className="flex items-start gap-2 pt-1 cursor-pointer select-none text-[11px] text-gray-600">
      <input
        type="checkbox"
        checked={agreedTerms}
        onChange={(e) => setAgreedTerms(e.target.checked)}
        className="mt-0.5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
      />
      <span>
        I have read and agree to the{' '}
        <button type="button" onClick={() => onOpenLegal('terms')} className="text-indigo-600 font-bold hover:underline cursor-pointer">
          Terms of Service
        </button>
        ,{' '}
        <button type="button" onClick={() => onOpenLegal('privacy')} className="text-indigo-600 font-bold hover:underline cursor-pointer">
          Privacy Policy
        </button>
        {' & '}
        <button type="button" onClick={() => onOpenLegal('refund')} className="text-indigo-600 font-bold hover:underline cursor-pointer">
          Refund Policy
        </button>
        .
      </span>
    </label>
  );
}
