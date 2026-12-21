import React from "react";
import PreFooterBanner from "./PreFooterBanner";
import LiveChatWidget from "./LiveChatWidget";
import FooterBottom from "./FooterBottom";
import { useContactLinks } from "../../hooks/useContactLinks";

// ল্যাপটপ ও মোবাইল-ফ্রেন্ডলি স্লিম ৫-কলাম প্রফেশনাল ডার্ক ফুটার
export default function Footer({ user, onNavigate, onSelectCategory }) {
  const { getWhatsAppUrl, getTelegramUrl, supportEmail } = useContactLinks();

  return (
    <>
      <PreFooterBanner />
      <LiveChatWidget user={user} />

      <footer className="mt-auto px-2.5 sm:px-4 pb-16 sm:pb-14 w-full">
        <div className="max-w-7xl mx-auto bg-[#0b1120] text-gray-300 pt-7 pb-5 px-5 sm:px-8 rounded-2xl shadow-lg">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-5 sm:gap-6 text-xs">
            {/* ১ম কলাম: ব্র্যান্ড ও বর্ণনা (মোবাইলে ফুল উইডথ) */}
            <div className="col-span-2 sm:col-span-3 lg:col-span-4 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg overflow-hidden bg-[#0b1120] border border-white/15 flex items-center justify-center shrink-0">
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
              <div className="flex flex-wrap items-center gap-2.5 pt-0.5 text-[11px]">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-emerald-600 text-white font-semibold"
                >
                  💬 WhatsApp
                </a>
                <a
                  href={getTelegramUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-sky-500 text-white font-semibold"
                >
                  ✈️ Telegram
                </a>
                <a
                  href={`mailto:${supportEmail}`}
                  className="text-gray-400 hover:text-white underline truncate"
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
                {["PayPal", "Venmo", "Chime", "CashApp", "Wise", "WeChat"].map(
                  (cat) => (
                    <li key={cat}>
                      <button
                        onClick={() => {
                          onSelectCategory && onSelectCategory(cat);
                          onNavigate && onNavigate("store");
                        }}
                        className="hover:text-white cursor-pointer"
                      >
                        {cat} Setup
                      </button>
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* ৩য় কলাম: Support */}
            <div className="lg:col-span-2 space-y-1.5">
              <h4 className="text-white font-extrabold text-xs uppercase tracking-wider">
                Support
              </h4>
              <ul className="space-y-1 text-[11px] text-gray-400">
                <li>
                  <button
                    onClick={() => onNavigate && onNavigate("track")}
                    className="hover:text-white cursor-pointer"
                  >
                    Track Order
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onNavigate && onNavigate("contact")}
                    className="hover:text-white cursor-pointer"
                  >
                    Custom Setup
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onNavigate && onNavigate("contact")}
                    className="hover:text-white cursor-pointer"
                  >
                    Contact Us
                  </button>
                </li>
                <li className="text-emerald-400 font-semibold">
                  ✓ 14-Day Refund
                </li>
              </ul>
            </div>

            {/* ৪র্থ কলাম: Company */}
            <div className="lg:col-span-2 space-y-1.5">
              <h4 className="text-white font-extrabold text-xs uppercase tracking-wider">
                Company
              </h4>
              <ul className="space-y-1 text-[11px] text-gray-400">
                <li>
                  <button
                    onClick={() => onNavigate && onNavigate("about")}
                    className="hover:text-white cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onNavigate && onNavigate("guides")}
                    className="hover:text-white cursor-pointer"
                  >
                    Setup Guides
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onNavigate && onNavigate("privacy")}
                    className="hover:text-white cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onNavigate && onNavigate("terms")}
                    className="hover:text-white cursor-pointer"
                  >
                    Terms of Service
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onNavigate && onNavigate("refund")}
                    className="hover:text-white cursor-pointer"
                  >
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
      </footer>
    </>
  );
}
