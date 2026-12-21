import React, { useState, useEffect } from "react";
import UserAvatar from "../common/UserAvatar";
import NotificationBell from "./NotificationBell";
import { scrollToSection } from "../../utils/scrollToSection";
import { useStore } from "../../context/StoreContext";

// Notification Bell, Multi-Currency Switcher ও Active Tab সহ Navbar
export default function Navbar({
  user,
  activePage,
  selectedCategory = "All",
  onSelectCategory,
  cartCount = 0,
  onOpenCart,
  onNavigate,
  onOpenAuth,
  onSearch,
}) {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("home");
  const { storeSettings, currency, setCurrency, currencies, notify } =
    useStore();

  useEffect(() => {
    if (activePage !== "store") {
      setActiveTab(activePage);
    } else if (activeTab !== "services") {
      setActiveTab("home");
    }
  }, [activePage]);

  const mobileCategories = [
    { label: "🌐 All", tag: "All" },
    { label: "💳 PayPal", tag: "PayPal" },
    { label: "💸 Venmo", tag: "Venmo" },
    { label: "💲 Cash App", tag: "CashApp" },
    { label: "🏦 Chime", tag: "Chime" },
    { label: "🌍 Wise", tag: "Wise" },
    { label: "💬 WeChat", tag: "WeChat" },
    { label: "₿ Crypto", tag: "Crypto" },
    { label: "📢 Social", tag: "Social" },
  ];

  const handleLiveSearch = (e) => {
    const val = e.target.value;
    setQuery(val);
    setActiveTab("services");
    if (onSearch) onSearch(val);
  };

  const handleMobileCat = (tag) => {
    if (onSelectCategory) onSelectCategory(tag);
    setActiveTab("services");
    onNavigate("store");
    scrollToSection("catalog");
  };

  const handleHomeClick = () => {
    setActiveTab("home");
    if (onSelectCategory) onSelectCategory("All");
    onNavigate("store");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleServicesClick = () => {
    setActiveTab("services");
    onNavigate("store");
    setTimeout(() => scrollToSection("catalog"), 50);
  };

  const handleCurrencyChange = (e) => {
    const selected = e.target.value;
    setCurrency(selected);
    notify(`Display currency switched to ${selected}`, "success");
  };

  const getTabClass = (tabName) =>
    `px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
      activePage === "store" && activeTab === tabName
        ? "bg-darazOrange text-white shadow-xs"
        : "text-gray-700 hover:text-darazOrange hover:bg-orange-50"
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#eff0f5] px-2 sm:px-4 pt-1.5 sm:pt-2 pb-1">
      <div className="max-w-7xl mx-auto bg-white shadow-sm rounded-xl border border-gray-200 overflow-visible">
        {/* টপ ট্রাস্ট বার + মাল্টি-কারেন্সি সুইচার */}
        <div className="bg-darazBlue text-white text-[10px] sm:text-[11px] py-1 sm:py-1.5 px-3 sm:px-4 rounded-t-xl flex justify-between items-center gap-2">
          <span className="truncate">
            🟢 <strong>OurGlobalShop</strong> — Global Digital Business &
            Payment Solutions
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden md:inline text-orange-300 font-semibold">
              ⚡{" "}
              {storeSettings?.announcementText ||
                "Instant Digital Delivery • 24/7 Support"}
            </span>
            <select
              value={currency}
              onChange={handleCurrencyChange}
              aria-label="Select Currency"
              className="bg-white/15 hover:bg-white/25 text-white font-bold text-[10px] sm:text-[11px] px-2 py-0.5 rounded border border-white/20 focus:outline-none cursor-pointer"
            >
              {Object.entries(currencies || {}).map(([code, info]) => (
                <option
                  key={code}
                  value={code}
                  className="text-gray-900 font-bold"
                >
                  {info.flag} {code} ({info.symbol})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* মেইন স্লিম নেভিগেশন সারি */}
        <nav className="px-2.5 py-2 sm:px-5 sm:py-2.5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 bg-white rounded-b-xl">
          <button
            onClick={handleHomeClick}
            className="flex items-center gap-2 sm:gap-2.5 text-left cursor-pointer shrink-0 group"
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl overflow-hidden flex items-center justify-center bg-white shrink-0">
              <img
                src="/logo-light.png"
                alt="OurGlobalShop Logo"
                className="w-full h-full object-contain scale-125"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black text-darazBlue tracking-widest leading-none">
                  OG<span className="text-darazOrange">S</span>
                </span>
                <span className="hidden sm:inline-block bg-orange-50 text-darazOrange border border-orange-200 text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider">
                  Verified
                </span>
              </div>
              <span className="text-[9px] sm:text-[10px] text-gray-500 font-bold tracking-wider lowercase block mt-0.5">
                ourglobalshop.com
              </span>
            </div>
          </button>

          <div className="hidden md:flex items-center gap-1.5 shrink-0">
            <button onClick={handleHomeClick} className={getTabClass("home")}>
              Home
            </button>
            <button
              onClick={handleServicesClick}
              className={getTabClass("services")}
            >
              Services
            </button>
            <button
              onClick={() => {
                setActiveTab("guides");
                onNavigate("guides");
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${activePage === "guides" ? "bg-darazOrange text-white shadow-xs" : "text-gray-700 hover:text-darazOrange hover:bg-orange-50"}`}
            >
              Guides
            </button>
          </div>

          {/* Notification Bell + Cart Icon + User Profile */}
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-bold lg:order-3 shrink-0">
            <NotificationBell user={user} onNavigate={onNavigate} />

            {user?.role !== "admin" && activePage !== "admin" && (
              <button
                onClick={onOpenCart}
                title="Shopping Cart"
                className="relative p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-gray-100 hover:bg-orange-100 text-gray-800 cursor-pointer"
              >
                <span className="text-sm sm:text-base leading-none">🛒</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-darazOrange text-white text-[9px] sm:text-[10px] font-black w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            )}

            {user ? (
              <button
                onClick={() =>
                  onNavigate(user.role === "admin" ? "admin" : "buyer")
                }
                className="bg-darazBlue hover:bg-darazOrange text-white pl-1.5 pr-2.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl flex items-center gap-1.5 max-w-[120px] sm:max-w-none cursor-pointer"
              >
                <UserAvatar user={user} sizeClass="w-5 h-5 sm:w-7 sm:h-7" />
                <span className="truncate text-[11px] sm:text-xs">
                  {user.role === "admin" ? "Admin" : user.name}
                </span>
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="bg-darazBlue hover:bg-darazOrange text-white px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs cursor-pointer"
              >
                Sign In
              </button>
            )}
          </div>

          <div className="relative w-full lg:flex-1 lg:max-w-md lg:order-2">
            <input
              type="text"
              value={query}
              onChange={handleLiveSearch}
              placeholder="🔍 Search PayPal, Venmo, Chime, Wise setups..."
              className="w-full bg-gray-100 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl border border-gray-200 focus:border-darazOrange focus:bg-white focus:outline-none text-xs"
            />
            {query && (
              <button
                onClick={() => {
                  setQuery("");
                  setActiveTab("home");
                  onSearch && onSearch("");
                }}
                className="absolute right-2.5 top-1.5 text-gray-400 hover:text-gray-700 text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        </nav>

        <div className="lg:hidden bg-gray-50 border-t border-gray-100 px-2.5 py-1.5 rounded-b-xl flex items-center gap-1.5 overflow-x-auto">
          {mobileCategories.map((cat) => (
            <button
              key={cat.tag}
              onClick={() => handleMobileCat(cat.tag)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
                selectedCategory === cat.tag
                  ? "bg-darazOrange text-white border-darazOrange"
                  : "bg-white text-gray-700 border-gray-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
