import React, { useState } from 'react';

export default function ProductDetailsTabs({ product }) {
  const [activeTab, setActiveTab] = useState('description');
  if (!product) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-xs mt-6 overflow-hidden">
      <div className="flex border-b border-gray-200 bg-gray-50/70 px-4 sm:px-6 overflow-x-auto">
        {[
          { id: 'description', label: '📋 Description & Included Items' },
          { id: 'specs', label: '⚙️ Technical Specifications' },
          { id: 'reviews', label: `⭐ Verified Reviews (${product.reviews || 35})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 text-xs font-extrabold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === tab.id ? 'border-indigo-600 text-indigo-600 bg-white' : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-5 sm:p-6 text-xs text-gray-600 leading-relaxed">
        {activeTab === 'description' && (
          <div className="space-y-4">
            <p className="text-gray-700 font-medium text-xs sm:text-sm">
              {product.description ||
                'Complete cross-border merchant integration package, compliance checklist, and cloud setup blueprint prepared by the OurGlobalShop Technical Team.'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/70">
                <h4 className="font-extrabold text-emerald-900 mb-1.5">✓ What You Receive:</h4>
                <ul className="space-y-1 text-emerald-800">
                  <li>• Step-by-Step Merchant Gateway Setup Blueprint</li>
                  <li>• API, Webhook & Multi-Currency Configuration Docs</li>
                  <li>• Official KYB / Compliance Readiness Checklist</li>
                  <li>• 1-on-1 Live Technical Onboarding Assistance</li>
                </ul>
              </div>
              <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-200/70">
                <h4 className="font-extrabold text-indigo-900 mb-1.5">🛡️ OurGlobalShop Guarantee:</h4>
                <ul className="space-y-1 text-indigo-800">
                  <li>• {product.warranty || '14-Day Money-Back Guarantee'}</li>
                  <li>• {product.delivery || 'Instant Digital Blueprint & Setup Support'}</li>
                  <li>• 24/7 Live Chat, WhatsApp & Email Support</li>
                  <li>• Updated for 2026 International Compliance</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'specs' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            {[
              { label: 'Solution Category', value: product.category },
              { label: 'Package Type', value: 'Digital Setup Blueprint & Consulting' },
              { label: 'Delivery Method', value: product.delivery || 'Dashboard + Email Instant Access' },
              { label: 'Buyer Protection', value: product.warranty || '14-Day Money-Back Guarantee' },
              { label: 'Supported Regions', value: 'USA, UK, EU, Canada & Global' },
              { label: 'Quality Assurance', value: 'Verified by OurGlobalShop QA Team' },
            ].map((row, idx) => (
              <div key={idx} className="flex justify-between p-3 rounded-lg bg-gray-50 border border-gray-200/80">
                <span className="text-gray-500 font-semibold">{row.label}:</span>
                <span className="font-extrabold text-gray-900">{row.value}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between bg-amber-50/70 border border-amber-200 p-3.5 rounded-xl">
              <div>
                <span className="font-extrabold text-gray-900 text-sm">★ {product.rating || '4.9'} / 5.0 Overall Score</span>
                <p className="text-gray-600 mt-0.5">Based on {product.reviews || 35} verified purchases on OurGlobalShop</p>
              </div>
              <span className="bg-emerald-600 text-white font-bold px-3 py-1 rounded-full text-[11px]">✓ Verified Orders</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
