import React from 'react';
import { scrollToSection } from '../../utils/scrollToSection';

// পেমেন্ট করার পর ধাপে ধাপে কী ডেলিভারি হবে তা দেখানোর Interactive Roadmap Modal
export default function SetupRoadmapModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const steps = [
    { time: '0 Mins (Instant)', title: 'Order Confirmation & Receipt', desc: 'Instant email receipt and dashboard activation via Paddle or verified Crypto TxID.' },
    { time: '5–15 Mins', title: 'Blueprint & API Kit Access', desc: 'Download step-by-step setup documentation, compliance checklist, and configuration files.' },
    { time: '1–6 Hours', title: '1-on-1 Specialist Onboarding', desc: 'Optional live assistance via Telegram, WhatsApp, or Zoom to verify your integration.' },
    { time: '14 Days', title: 'Full Buyer Protection Window', desc: 'Covered by our transparent 14-day refund & technical support guarantee.' }
  ];

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div onClick={(e) => e.stopPropagation()} className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-fade-up text-xs">
        <div className="bg-darazBlue text-white px-5 py-4 flex justify-between items-center">
          <div>
            <span className="text-[10px] text-emerald-400 font-extrabold uppercase">Transparent Delivery Timeline</span>
            <h3 className="text-base font-black">🗺️ How Your Setup Is Delivered</h3>
          </div>
          <button onClick={onClose} className="bg-white/10 hover:bg-white/20 w-7 h-7 rounded-full font-bold cursor-pointer">✕</button>
        </div>

        <div className="p-5 space-y-3">
          {steps.map((s, idx) => (
            <div key={idx} className="flex gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200/80">
              <div className="w-7 h-7 rounded-full bg-indigo-600 text-white font-black flex items-center justify-center shrink-0">
                {idx + 1}
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-darazOrange uppercase">{s.time}</span>
                <h4 className="font-extrabold text-gray-900 text-xs">{s.title}</h4>
                <p className="text-[11px] text-gray-500 mt-0.5 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}

          <button
            onClick={() => { onClose(); scrollToSection('catalog'); }}
            className="w-full bg-darazOrange hover:bg-orange-600 text-white font-extrabold py-2.5 rounded-xl cursor-pointer mt-2"
          >
            Choose Your Solution Package ➔
          </button>
        </div>
      </div>
    </div>
  );
}
