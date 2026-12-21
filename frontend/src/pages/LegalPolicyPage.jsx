import React from 'react';
import { useContactLinks } from '../hooks/useContactLinks';

// Privacy Policy, Terms of Service এবং Replacement Policy পেজ
export default function LegalPolicyPage({ pageType, onBack }) {
  const { supportEmail } = useContactLinks();

  const titles = {
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    refund: '14-Day Replacement & Refund Policy'
  };

  return (
    <section className="max-w-4xl mx-auto px-4 my-8 animate-fade-up">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
        <div className="flex justify-between items-center border-b pb-4">
          <h1 className="text-xl sm:text-2xl font-black text-darazBlue">{titles[pageType] || 'Store Policy'}</h1>
          <button onClick={onBack} className="text-xs font-bold text-indigo-600 hover:underline cursor-pointer">
            ← Back to Store
          </button>
        </div>

        <p>
          At <strong>OurGlobalService (ourglobalservice.com)</strong>, we prioritize buyer security, account authenticity, and transparent service delivery.
        </p>

        <ul className="list-disc pl-5 space-y-2 text-gray-700">
          <li><strong>Account Warranty:</strong> All verified accounts include a 14-day replacement warranty for login or initial verification issues when used with a clean residential IP.</li>
          <li><strong>Data Privacy:</strong> Buyer emails, order histories, and delivered credentials are strictly encrypted and never shared with third parties.</li>
          <li><strong>Order & Support:</strong> For any assistance or replacement request, contact our 24/7 desk at <strong>{supportEmail}</strong>.</li>
        </ul>
      </div>
    </section>
  );
}
