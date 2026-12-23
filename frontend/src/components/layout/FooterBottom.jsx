import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import SystemStatusModal from '../common/SystemStatusModal';

// ক্লিকেবল Live System Status ব্যাজ ও Paddle ডিসক্লেইমারসহ ফুটার বটম বার
export default function FooterBottom() {
  const { currency } = useStore();
  const [statusOpen, setStatusOpen] = useState(false);

  return (
    <>
      <div className="mt-5 pt-4 border-t border-white/15 space-y-3 text-[11px] text-gray-300 lg:pr-44">
        <div className="flex flex-col md:flex-row justify-between items-center gap-2.5">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
            <p className="text-[11px]">
              © {new Date().getFullYear()} <strong className="text-white">OurGlobalShop</strong>. All rights reserved.
            </p>
            <button
              type="button"
              onClick={() => setStatusOpen(true)}
              title="Click to inspect live server & gateway uptime"
              className="inline-flex items-center gap-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full cursor-pointer transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              All Systems Operational
            </button>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-1.5">
            <span className="bg-white text-[#1A1F71] font-black italic text-[10px] px-2 py-0.5 rounded">VISA</span>
            <span className="bg-slate-900 border border-slate-700 text-white font-bold text-[10px] px-2 py-0.5 rounded">MasterCard</span>
            <span className="bg-white text-[#003087] font-black text-[10px] px-2 py-0.5 rounded">PayPal</span>
            <span className="bg-white text-black font-extrabold text-[10px] px-2 py-0.5 rounded"> Pay</span>
            <span className="bg-white text-gray-800 font-extrabold text-[10px] px-2 py-0.5 rounded">G Pay</span>
            <span className="bg-emerald-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded">₿ USDT</span>
            <span className="bg-white/10 border border-white/15 px-2 py-0.5 rounded text-white font-bold text-[10px]">
              🌐 {currency || 'USD'} | EN
            </span>
          </div>
        </div>

        <p className="text-center md:text-left text-[10px] text-gray-400 border-t border-white/10 pt-2.5 leading-relaxed">
          Our order process is conducted by our online reseller <strong className="text-gray-300">Paddle.com</strong>. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns.
        </p>
      </div>

      <SystemStatusModal isOpen={statusOpen} onClose={() => setStatusOpen(false)} />
    </>
  );
}
