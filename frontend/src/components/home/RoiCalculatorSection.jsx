import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { scrollToSection } from '../../utils/scrollToSection';

// চোখের আরামদায়ক সফট ইন্ডিগো-গ্লাস কালারে Interactive Savings & ROI ক্যালকুলেটর
export default function RoiCalculatorSection() {
  const { formatPrice } = useStore();
  const [monthlyVolume, setMonthlyVolume] = useState(5000);

  const monthlySavings = Number((monthlyVolume * 0.036).toFixed(2));
  const yearlySavings = Number((monthlySavings * 12).toFixed(2));
  const paybackDays = Math.max(1, Math.ceil((65 / Math.max(1, monthlySavings)) * 30));

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 my-8">
      <div className="bg-gradient-to-br from-white via-indigo-50/60 to-orange-50/40 rounded-2xl border border-indigo-200/80 shadow-xs p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-3">
          <span className="inline-block bg-emerald-100 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
            📊 Interactive Savings & ROI Estimator
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-darazBlue leading-snug">
            Calculate How Much You Save With Direct Global Setup
          </h2>
          <p className="text-xs text-gray-600 leading-relaxed">
            Slide your estimated monthly international sales volume to see how quickly an OurGlobalShop gateway & multi-currency setup pays for itself.
          </p>

          <div className="pt-2 space-y-2">
            <div className="flex justify-between text-xs font-extrabold">
              <span className="text-gray-700">Your Monthly International Volume:</span>
              <span className="text-darazOrange text-base">{formatPrice(monthlyVolume)} / mo</span>
            </div>
            <input
              type="range"
              min="1000"
              max="50000"
              step="500"
              value={monthlyVolume}
              onChange={(e) => setMonthlyVolume(Number(e.target.value))}
              className="w-full accent-darazOrange cursor-pointer h-2 bg-indigo-100 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-bold">
              <span>$1,000/mo</span>
              <span>$25,000/mo</span>
              <span>$50,000/mo</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-indigo-100 rounded-2xl p-5 shadow-xs space-y-3.5 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-50/70 p-3 rounded-xl border border-emerald-200/80">
              <span className="text-[10px] text-gray-500 font-bold block">Est. Monthly Savings</span>
              <strong className="text-lg font-black text-emerald-600">{formatPrice(monthlySavings)}</strong>
            </div>
            <div className="bg-orange-50/70 p-3 rounded-xl border border-orange-200/80">
              <span className="text-[10px] text-gray-500 font-bold block">Est. Annual Savings</span>
              <strong className="text-lg font-black text-darazOrange">{formatPrice(yearlySavings)}</strong>
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-200/80 px-3.5 py-2 rounded-lg text-[11px] text-indigo-700 font-extrabold text-center">
            ⚡ Setup Investment Recovered in ~{paybackDays} Day{paybackDays > 1 ? 's' : ''}!
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('catalog')}
            className="w-full bg-darazOrange hover:bg-orange-600 text-white font-extrabold py-2.5 rounded-xl shadow-xs cursor-pointer transition-colors"
          >
            Start Saving Today — Choose Setup ➔
          </button>
        </div>
      </div>
    </section>
  );
}
