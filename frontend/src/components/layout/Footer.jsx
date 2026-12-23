import React from "react";
import PreFooterBanner from "./PreFooterBanner";
import LiveChatWidget from "./LiveChatWidget";
import FooterBottom from "./FooterBottom";
import { useContactLinks } from "../../hooks/useContactLinks";

// Aurora Spotlight Glow, Top Neon Gradient Border ও Cyber Grid ব্যাকগ্রাউন্ডসহ ইউনিক ফুটার
export default function Footer({ user, onNavigate, onSelectCategory }) {
  const { getWhatsAppUrl, getTelegramUrl, supportEmail } = useContactLinks();

  return (
    <>
      <PreFooterBanner />
      <LiveChatWidget user={user} />

      <footer className="mt-auto px-2.5 sm:px-4 pb-16 sm:pb-10 w-full">
        <div className="relative max-w-7xl mx-auto bg-[#060913] border border-slate-800/90 text-white rounded-2xl shadow-2xl overflow-hidden">
          {/* ওপরের প্রিমিয়াম কমলা-ইন্ডিগো-সবুজ গ্রেডিয়েন্ট বর্ডার লাইন */}
          <div className="h-[3px] w-full bg-gradient-to-r from-darazOrange via-indigo-500 to-emerald-400" />

          {/* ব্যাকগ্রাউন্ডে সূক্ষ্ম সাইবার গ্রিড ও অরোরা স্পটলাইট গ্লো */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 15% 20%, rgba(245, 114, 36, 0.35), transparent 40%), radial-gradient(circle at 85% 80%, rgba(99, 102, 241, 0.35), transparent 45%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "100% 100%, 100% 100%, 28px 28px, 28px 28px",
            }}
          />

          <div className="relative z-10 p-5 sm:p-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-5 sm:gap-6 text-xs">
              {/* ১ম কলাম: ব্র্যান্ড ও বর্ণনা */}
              <div className="col-span-2 sm:col-span-3 lg:col-span-4 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg overflow-hidden bg-slate-900/90 border border-white/15 flex items-center justify-center shrink-0 shadow-inner">
                    <img
                      src="/logo-dark.png"
                      alt="OurGlobalShop Logo"
                      className="w-full h-full object-contain scale-125"
                    />
                  </div>
                  <div>
                    <span className="text-white font-black text-lg block leading-none">
                      OurGlobal<span className="text-darazOrange">Shop</span>
                    </span>
                    <span className="text-[9px] text-emerald-400 font-bold tracking-wider uppercase block mt-0.5">
                      Digital Solutions
                    </span>
                  </div>
                </div>
                <p className="text-gray-400 text-[11px] leading-relaxed max-w-sm">
                  International payment gateway setup, multi-currency business
                  onboarding, and cloud tools backed by a 14-day refund guarantee.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px]">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-emerald-600 border border-white/10 text-white font-semibold transition-colors"
                  >
                    💬 WhatsApp
                  </a>
                  <a
                    href={getTelegramUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-sky-500 border border-white/10 text-white font-semibold transition-colors"
                  >
                    ✈️ Telegram
                  </a>
                  <a
                    href={`mailto:${supportEmail}`}
                    className="text-gray-400 hover:text-amber-300 underline truncate transition-colors"
                  >
                    ✉️ {supportEmail}
                  </a>
                </div>
              </div>

              {/* ২য় কলাম: Solutions */}
              <div className="lg:col-span-2 space-y-1.5">
                <h4 className="text-white font-extrabold text-xs uppercase tracking-wider">
                  Solutions
                </h4>
                <ul className="space-y-1 text-[11px] text-gray-400">
                  {["PayPal", "Venmo", "Chime", "CashApp", "Wise", "WeChat"].map((cat) => (
                    <li key={cat}>
                      <button
                        onClick={() => {
                          onSelectCategory && onSelectCategory(cat);
                          onNavigate && onNavigate("store");
                        }}
                        className="hover:text-darazOrange transition-colors cursor-pointer"
                      >
                        {cat} Setup
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ৩য় কলাম: Support */}
              <div className="lg:col-span-2 space-y-1.5">
                <h4 className="text-white font-extrabold text-xs uppercase tracking-wider">
                  Support
                </h4>
                <ul className="space-y-1 text-[11px] text-gray-400">
                  <li>
                    <button onClick={() => onNavigate && onNavigate("track")} className="hover:text-darazOrange transition-colors cursor-pointer">
                      Track Order
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate && onNavigate("contact")} className="hover:text-darazOrange transition-colors cursor-pointer">
                      Custom Setup
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate && onNavigate("contact")} className="hover:text-darazOrange transition-colors cursor-pointer">
                      Contact Us
                    </button>
                  </li>
                  <li className="text-emerald-400 font-semibold">✓ 14-Day Refund</li>
                </ul>
              </div>

              {/* ৪র্থ কলাম: Company */}
              <div className="lg:col-span-2 space-y-1.5">
                <h4 className="text-white font-extrabold text-xs uppercase tracking-wider">
                  Company
                </h4>
                <ul className="space-y-1 text-[11px] text-gray-400">
                  <li>
                    <button onClick={() => onNavigate && onNavigate("about")} className="hover:text-darazOrange transition-colors cursor-pointer">
                      About Us
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate && onNavigate("guides")} className="hover:text-darazOrange transition-colors cursor-pointer">
                      Setup Guides
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate && onNavigate("privacy")} className="hover:text-darazOrange transition-colors cursor-pointer">
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate && onNavigate("terms")} className="hover:text-darazOrange transition-colors cursor-pointer">
                      Terms of Service
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate && onNavigate("refund")} className="hover:text-darazOrange transition-colors cursor-pointer">
                      Refund Policy
                    </button>
                  </li>
                </ul>
              </div>

              {/* ৫ম কলাম: Buyer Protection */}
              <div className="lg:col-span-2 space-y-1.5">
                <h4 className="text-white font-extrabold text-xs uppercase tracking-wider">
                  Protection
                </h4>
                <ul className="space-y-1 text-[11px] text-gray-400">
                  <li>🛡️ 14-Day Guarantee</li>
                  <li>⚡ Instant Delivery</li>
                  <li>🔒 256-Bit SSL</li>
                  <li>🎧 24/7 Live Care</li>
                </ul>
              </div>
            </div>

            <FooterBottom />
          </div>
        </div>
      </footer>
    </>
  );
}
