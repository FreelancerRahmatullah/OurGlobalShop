import React from 'react';

// Displays selected account details, price, and included features on the left side
export default function CheckoutSummary({ product }) {
  return (
    <div className="bg-gray-50 p-5 rounded-lg border border-gray-200 flex flex-col justify-between">
      <div>
        <span className="inline-block bg-darazOrange text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
          {product.category} Verified
        </span>
        <h4 className="text-base font-extrabold text-darazBlue mt-2 leading-snug">
          {product.title}
        </h4>
        <div className="mt-3 text-2xl font-black text-darazOrange">
          ${product.price.toFixed(2)}{' '}
          <span className="text-xs text-gray-400 font-normal">USD</span>
        </div>

        {/* Included Package Details */}
        <div className="mt-4 pt-4 border-t border-gray-200 space-y-2 text-xs text-gray-700">
          <p className="font-bold text-darazBlue">Package Includes:</p>
          <ul className="space-y-1.5">
            <li>✓ Full Account Login & Recovery Email Access</li>
            <li>✓ Phone & KYC Verification Completed</li>
            <li>✓ Clean Residential IP & Login Setup Guide</li>
            <li>✓ {product.warranty}</li>
            <li>✓ 24/7 Post-Delivery Live Support</li>
          </ul>
        </div>
      </div>

      <div className="mt-6 pt-3 border-t text-[11px] text-green-700 font-semibold">
        🔒 100% Buyer Protection • Instant Credential Dispatch
      </div>
    </div>
  );
}
