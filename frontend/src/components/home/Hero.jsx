import React, { useState } from 'react';
import { scrollToSection } from '../../utils/scrollToSection';
import SolutionFinderModal from './SolutionFinderModal';
import BundleBuilderModal from './BundleBuilderModal';
import SetupRoadmapModal from '../common/SetupRoadmapModal';

// মোবাইল ও ল্যাপটপ উভয় স্ক্রিনে ১০০% রেসপন্সিভ ও ফাস্ট হিরো ব্যানার
export default function Hero({ onOpenContact }) {
  const [quizOpen, setQuizOpen] = useState(false);
  const [bundleOpen, setBundleOpen] = useState(false);
  const [roadmapOpen, setRoadmapOpen] = useState(false);

  return (
    <>
      <div className="bg-gradient-to-r from-darazBlue via-slate-900 to-orange-950 text-white p-4 sm:p-6 rounded-2xl shadow-sm space-y-3 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 text-orange-300 text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full">
            <span>🛡️ 14-Day Refund Guarantee</span>
            <span>•</span>
            <span>⚡ Instant Delivery</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-[10px] sm:text-[11px] text-gray-200 font-semibold">
            <span>✅ <strong>100%</strong> Verified</span>
            <span>🌍 <strong>USA/UK/EU</strong> Ready</span>
            <span>🎧 <strong>24/7</strong> Support</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <h1 className="text-lg sm:text-2xl lg:text-[27px] font-black leading-tight">
            Global <span className="text-darazOrange">Payment Setup, Cloud & Business</span> Solutions
          </h1>
          <p className="text-[11px] sm:text-xs text-gray-300 leading-relaxed max-w-3xl">
            International business onboarding, multi-currency payment integrations, and digital growth tools. Checkout securely via <strong>Global Cards, Apple Pay, PayPal</strong>, or <strong>Crypto</strong>.
          </p>
        </div>

        {/* মোবাইলে ২ কলাম গ্রিড এবং ল্যাপটপে এক লাইনের বাটন সারি */}
        <div className="pt-1 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
          <button type="button" onClick={() => scrollToSection('catalog')} className="col-span-2 sm:col-span-1 btn-shine bg-darazOrange hover:bg-orange-600 text-white font-bold px-3.5 py-2 rounded-lg text-xs cursor-pointer shadow-sm whitespace-nowrap text-center">
            Explore Services ➔
          </button>
          <button type="button" onClick={() => setBundleOpen(true)} className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-3 py-2 rounded-lg text-[11px] sm:text-xs cursor-pointer shadow-sm whitespace-nowrap text-center">
            🎁 Bundle (20% OFF)
          </button>
          <button type="button" onClick={() => setQuizOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3 py-2 rounded-lg text-[11px] sm:text-xs cursor-pointer shadow-sm whitespace-nowrap text-center">
            🎯 Solution Quiz
          </button>
          <button type="button" onClick={() => setRoadmapOpen(true)} className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-3 py-2 rounded-lg text-[11px] sm:text-xs cursor-pointer whitespace-nowrap text-center">
            🗺️ Roadmap
          </button>
          <button type="button" onClick={() => onOpenContact && onOpenContact()} className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-3 py-2 rounded-lg text-[11px] sm:text-xs cursor-pointer whitespace-nowrap text-center">
            💬 Custom Setup
          </button>
        </div>
      </div>

      <SolutionFinderModal isOpen={quizOpen} onClose={() => setQuizOpen(false)} />
      <BundleBuilderModal isOpen={bundleOpen} onClose={() => setBundleOpen(false)} />
      <SetupRoadmapModal isOpen={roadmapOpen} onClose={() => setRoadmapOpen(false)} />
    </>
  );
}
