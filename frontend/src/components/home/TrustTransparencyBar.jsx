import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';

// কাস্টমারদের ১০০% আস্থা ও Paddle দ্রুত অ্যাপ্রুভালের জন্য Interactive Transparency & Compliance Ledger
export default function TrustTransparencyBar() {
  const { navigateTo } = useStore();
  const [activeAudit, setActiveAudit] = useState(null);

  const pillars = [
    {
      id: 'mor',
      icon: '🏛️',
      title: 'Paddle Merchant of Record',
      badge: 'Verified Billing',
      detail: 'All card & PayPal payments are securely processed by Paddle.com with full global VAT/Sales Tax compliance and PCI-DSS Level 1 security.'
    },
    {
      id: 'refund',
      icon: '🛡️',
      title: '14-Day Money-Back Protection',
      badge: '100% Covered',
      detail: 'Every digital setup blueprint and consulting package includes a transparent 14-day refund policy if deliverables do not match specifications.'
    },
    {
      id: 'sla',
      icon: '⚡',
      title: 'Zero-Wait Digital Fulfillment',
      badge: '99.8% Uptime',
      detail: 'Automated dashboard delivery with 24/7 live technical onboarding via Telegram, WhatsApp, and priority support tickets.'
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 my-5">
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-xs p-4 sm:p-5 space-y-3 text-xs">
        <div className="flex flex-wrap justify-between items-center gap-2 border-b border-gray-100 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-extrabold text-darazBlue uppercase tracking-wider text-[11px]">
              Verified Compliance & Buyer Protection Ledger
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-bold text-indigo-600">
            <button onClick={() => navigateTo('terms')} className="hover:underline cursor-pointer">Terms</button>
            <span>•</span>
            <button onClick={() => navigateTo('privacy')} className="hover:underline cursor-pointer">Privacy</button>
            <span>•</span>
            <button onClick={() => navigateTo('refund')} className="hover:underline cursor-pointer">14-Day Refund</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {pillars.map((p) => (
            <div
              key={p.id}
              onClick={() => setActiveAudit(activeAudit === p.id ? null : p.id)}
              className="p-3 rounded-xl bg-gray-50/80 hover:bg-indigo-50/50 border border-gray-200/80 cursor-pointer transition-all"
            >
              <div className="flex justify-between items-center">
                <span className="font-extrabold text-gray-900 flex items-center gap-1.5">
                  <span>{p.icon}</span>
                  <span>{p.title}</span>
                </span>
                <span className="bg-emerald-100 text-emerald-700 text-[9px] font-black px-2 py-0.5 rounded-full">
                  {p.badge}
                </span>
              </div>
              <p className="text-[11px] text-gray-500 mt-1.5 leading-relaxed">{p.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
