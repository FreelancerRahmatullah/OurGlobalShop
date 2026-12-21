import React from "react";
import PreFooterBanner from "./PreFooterBanner";
import LiveChatWidget from "./LiveChatWidget";
import FooterBottom from "./FooterBottom";
import { useContactLinks } from "../../hooks/useContactLinks";

// ডায়নামিক WhatsApp ও Telegram লিংকসহ ৫-কলাম প্রফেশনাল ডার্ক ফুটার
export default function Footer({ user, onNavigate, onSelectCategory }) {
  const { getWhatsAppUrl, getTelegramUrl, supportEmail } = useContactLinks();

  return (
    <>
      <PreFooterBanner />
      <LiveChatWidget user={user} />

      <footer className="mt-auto px-4 pb-20 w-full">
        <div className="max-w-7xl mx-auto bg-[#0b1120] text-gray-300 pt-12 pb-8 px-6 sm:px-10 rounded-2xl shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 text-xs">
            <div className="lg:col-span-3 space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#0b1120] border border-white/15 flex items-center justify-center shrink-0">
                  <img
                    src="/logo-dark.png"
                    alt="OurGlobalService Logo"
                    className="w-full h-full object-contain scale-125"
                  />
                </div>
                <div>
                  <span className="text-white font-black text-xl block leading-none">
                    OurGlobal<span className="text-darazOrange">Service</span>
                  </span>
                  <span className="text-[10px] text-emerald-400 font-bold tracking-wider uppercase block mt-1">
                    Verified Marketplace
                  </span>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Verified USA, UK & Global financial and social accounts built
                for international entrepreneurs. Backed by replacement warranty
                & 24/7 support.
              </p>
              <div className="flex items-center gap-2 pt-1">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-emerald-600 flex items-center justify-center text-white"
                >
                  💬
                </a>
                <a
                  href={getTelegramUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-sky-500 flex items-center justify-center text-white"
                >
                  ✈️
                </a>
              </div>
              <div className="text-[11px] text-gray-400 pt-1">
                ✉️{" "}
                <a
                  href={`mailto:${supportEmail}`}
                  className="hover:text-white underline"
                >
                  {supportEmail}
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <h4 className="text-white font-extrabold text-sm">Services</h4>
              <ul className="space-y-2 text-gray-400">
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
                        {cat} Accounts
                      </button>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <h4 className="text-white font-extrabold text-sm">Support</h4>
              <ul className="space-y-2 text-gray-400">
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
                    Custom Account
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
                <li>
                  <span className="text-emerald-400 font-semibold">
                    ✓ 14-Day Warranty
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <h4 className="text-white font-extrabold text-sm">Company</h4>
              <ul className="space-y-2 text-gray-400">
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
                    Replacement Policy
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-2.5">
              <h4 className="text-white font-extrabold text-sm">
                Buyer Protection
              </h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">🛡️</span>
                  <span>14-Day Replacement Guarantee</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-400 font-bold">⚡</span>
                  <span>5–15 Min Instant Delivery</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-sky-400 font-bold">🔒</span>
                  <span>256-Bit SSL & Secure Checkout</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-indigo-400 font-bold">🎧</span>
                  <span>24/7 Post-Delivery Live Care</span>
                </li>
              </ul>
            </div>
          </div>

          <FooterBottom />
        </div>
      </footer>
    </>
  );
}
