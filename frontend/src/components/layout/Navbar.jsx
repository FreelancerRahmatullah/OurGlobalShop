import React, { useState, useEffect, useRef } from 'react';
import UserAvatar from '../common/UserAvatar';
import NotificationBell from './NotificationBell';
import ThemeToggle from '../common/ThemeToggle';
import { scrollToSection } from '../../utils/scrollToSection';
import { useStore } from '../../context/StoreContext';
import { ENABLE_FIVERR_DEMO, DEMO_BUYER_USER, DEMO_ADMIN_USER, DEMO_SAMPLE_ORDERS } from '../../utils/demoMode';

// Fiverr 1-Click Buyer/Admin Demo, Instant Search, Dark/Light ThemeToggle ও Currency Switcher সহ Navbar
export default function Navbar({
  user, activePage, selectedCategory = 'All', onSelectCategory,
  cartCount = 0, onOpenCart, onNavigate, onOpenAuth, onSearch
}) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('home');
  const searchInputRef = useRef(null);
  const {
    loginUser, orders, setOrders, products, setActiveProduct,
    formatPrice, storeSettings, currency, setCurrency, currencies, notify
  } = useStore();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (activePage !== 'store') setActiveTab(activePage);
    else if (activeTab !== 'services') setActiveTab('home');
  }, [activePage]);

  // Fiverr ক্লায়েন্টদের জন্য লগইন ছাড়াই ১-ক্লিক Buyer বা Admin ডেমো চালু করার ফাংশন
  const launchDemo = (role) => {
    const demoUser = role === 'admin' ? DEMO_ADMIN_USER : DEMO_BUYER_USER;
    localStorage.setItem('ogs_user', JSON.stringify(demoUser));
    localStorage.setItem('ogs_token', 'demo-preview-token');
    if (!orders || orders.length === 0) setOrders(DEMO_SAMPLE_ORDERS);
    loginUser(demoUser);
    onNavigate(role === 'admin' ? 'admin' : 'buyer');
    notify(`🎯 Fiverr ${role === 'admin' ? 'Admin Panel' : 'Buyer Dashboard'} Demo Activated!`, 'success');
  };

  const mobileCategories = [
    { label: '🌐 All', tag: 'All' }, { label: '💳 PayPal', tag: 'PayPal' },
    { label: '💸 Venmo', tag: 'Venmo' }, { label: '💲 Cash App', tag: 'CashApp' },
    { label: '🏦 Chime', tag: 'Chime' }, { label: '🌍 Wise', tag: 'Wise' },
    { label: '💬 WeChat', tag: 'WeChat' }, { label: '₿ Crypto', tag: 'Crypto' },
    { label: '📢 Social', tag: 'Social' }
  ];

  const handleLiveSearch = (e) => {
    const val = e.target.value;
    setQuery(val);
    setActiveTab('services');
    if (onSearch) onSearch(val);
  };

  const handleMobileCat = (tag) => {
    onSelectCategory && onSelectCategory(tag);
    setActiveTab('services');
    onNavigate('store');
    scrollToSection('catalog');
  };

  const handleHomeClick = () => {
    setActiveTab('home');
    onSelectCategory && onSelectCategory('All');
    onNavigate('store');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServicesClick = () => {
    setActiveTab('services');
    onNavigate('store');
    setTimeout(() => scrollToSection('catalog'), 50);
  };

  const getTabClass = (tab) =>
    `px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
      activePage === 'store' && activeTab === tab ? 'bg-darazOrange text-white shadow-xs' : 'text-gray-700 hover:text-darazOrange hover:bg-orange-50'
    }`;

  const suggestions = query.trim()
    ? products.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase())).slice(0, 4)
    : [];
  return (
    <header className="sticky top-0 z-40 w-full bg-[#eff0f5] px-2 sm:px-4 pt-1.5 sm:pt-2 pb-1">
      <div className="max-w-7xl mx-auto bg-white shadow-sm rounded-xl border border-gray-200 overflow-visible">
        {/* টপ বার: ঘোষণা, Fiverr Demo বাটন, Dark/Light থিম টগল ও কারেন্সি সুইচার */}
        <div className="bg-darazBlue text-white text-[10px] sm:text-[11px] py-1 sm:py-1.5 px-3 sm:px-4 rounded-t-xl flex justify-between items-center gap-2">
          <span className="truncate hidden sm:inline">
            🟢 <strong>OurGlobalShop</strong> — Global Digital Business & Payment Solutions
          </span>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 ml-auto">
            <span className="hidden xl:inline text-orange-300 font-semibold">
              ⚡ {(storeSettings?.announcementText || 'Instant Digital Delivery • 24/7 Support').replace(/Credential/gi, 'Digital')}
            </span>

            {ENABLE_FIVERR_DEMO && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => launchDemo('buyer')}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded cursor-pointer whitespace-nowrap"
                >
                  👤 Buyer Demo
                </button>
                <button
                  type="button"
                  onClick={() => launchDemo('admin')}
                  className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded cursor-pointer whitespace-nowrap"
                >
                  🛡️ Admin Demo
                </button>
              </div>
            )}

            <ThemeToggle />

            <select
              value={currency}
              onChange={(e) => { setCurrency(e.target.value); notify(`Currency switched to ${e.target.value}`, 'success'); }}
              aria-label="Select Currency"
              className="bg-white/15 hover:bg-white/25 text-white font-bold text-[10px] sm:text-[11px] px-2 py-0.5 rounded border border-white/20 focus:outline-none cursor-pointer"
            >
              {Object.entries(currencies || {}).map(([code, info]) => (
                <option key={code} value={code} className="text-gray-900 font-bold">
                  {info.flag} {code} ({info.symbol})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* মেইন নেভিগেশন সারি */}
        <nav className="px-2.5 py-2 sm:px-5 sm:py-2.5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 bg-white rounded-b-xl">
          <button onClick={handleHomeClick} className="flex items-center gap-2 sm:gap-2.5 text-left cursor-pointer shrink-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl overflow-hidden flex items-center justify-center bg-white shrink-0">
              <img src="/logo-light.png" alt="OurGlobalShop Logo" className="w-full h-full object-contain scale-125" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black text-darazBlue tracking-widest leading-none">
                  OG<span className="text-darazOrange">S</span>
                </span>
                <span className="hidden sm:inline-block bg-orange-50 text-darazOrange border border-orange-200 text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase">
                  Verified
                </span>
              </div>
              <span className="text-[9px] sm:text-[10px] text-gray-500 font-bold tracking-wider lowercase block mt-0.5">
                ourglobalshop.com
              </span>
            </div>
          </button>

          <div className="hidden lg:flex items-center gap-1.5 shrink-0">
            <button onClick={handleHomeClick} className={getTabClass('home')}>Home</button>
            <button onClick={handleServicesClick} className={getTabClass('services')}>Services</button>
            <button
              onClick={() => { setActiveTab('guides'); onNavigate('guides'); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                activePage === 'guides' ? 'bg-darazOrange text-white shadow-xs' : 'text-gray-700 hover:text-darazOrange hover:bg-orange-50'
              }`}
            >
              Guides
            </button>
          </div>

          {/* ডান পাশের আইকন: মোবাইলে শুধু Notification Bell, ল্যাপটপে Cart ও Profile */}
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-bold lg:order-3 shrink-0">
            <NotificationBell user={user} onNavigate={onNavigate} />

            {user?.role !== 'admin' && activePage !== 'admin' && (
              <button onClick={onOpenCart} title="Shopping Cart" className="hidden lg:flex relative p-2.5 rounded-xl bg-gray-100 hover:bg-orange-100 text-gray-800 cursor-pointer">
                <span className="text-base leading-none">🛒</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-darazOrange text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            )}

            {user ? (
              <button onClick={() => onNavigate(user.role === 'admin' ? 'admin' : 'buyer')} className="hidden lg:flex bg-darazBlue hover:bg-darazOrange text-white pl-1.5 pr-2.5 py-1.5 rounded-xl items-center gap-1.5 cursor-pointer">
                <UserAvatar user={user} sizeClass="w-7 h-7" />
                <span className="truncate text-xs">{user.role === 'admin' ? 'Admin' : user.name}</span>
              </button>
            ) : (
              <button onClick={onOpenAuth} className="hidden lg:inline-flex bg-darazBlue hover:bg-darazOrange text-white px-4 py-2 rounded-xl text-xs cursor-pointer">
                Sign In
              </button>
            )}
          </div>

          {/* সার্চ ইনপুট ও ইনস্ট্যান্ট অটোকমপ্লিট সাজেশন ড্রপডাউন */}
          <div className="relative w-full lg:flex-1 lg:max-w-md lg:order-2">
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={handleLiveSearch}
              placeholder="🔍 Search PayPal, Venmo, Chime, Wise setups..."
              className="w-full bg-gray-100 pl-3 pr-16 py-1.5 sm:pl-4 sm:pr-16 sm:py-2 rounded-lg sm:rounded-xl border border-gray-200 focus:border-darazOrange focus:bg-white focus:outline-none text-xs"
            />
            {query ? (
              <button onClick={() => { setQuery(''); setActiveTab('home'); onSearch && onSearch(''); }} className="absolute right-2.5 top-1.5 text-gray-400 hover:text-gray-700 text-xs font-bold cursor-pointer">
                ✕
              </button>
            ) : (
              <span className="hidden sm:inline-block absolute right-2.5 top-1.5 bg-white border border-gray-200 text-gray-400 text-[10px] font-mono px-1.5 py-0.5 rounded">
                Ctrl+K
              </span>
            )}

            {suggestions.length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 overflow-hidden divide-y divide-gray-100 text-xs">
                {suggestions.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => { setActiveProduct(item); setQuery(''); onNavigate('details'); }}
                    className="p-2.5 hover:bg-indigo-50 flex justify-between items-center gap-2 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <span className="text-[9px] font-extrabold uppercase text-indigo-600 block">{item.category}</span>
                      <span className="font-bold text-gray-900 truncate block">{item.title}</span>
                    </div>
                    <span className="font-black text-darazOrange shrink-0">{formatPrice(item.price)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* মোবাইল ক্যাটাগরি বার */}
        <div className="lg:hidden bg-gray-50 border-t border-gray-100 px-2.5 py-1.5 rounded-b-xl flex items-center gap-1.5 overflow-x-auto">
          {mobileCategories.map((cat) => (
            <button
              key={cat.tag}
              onClick={() => handleMobileCat(cat.tag)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
                selectedCategory === cat.tag ? 'bg-darazOrange text-white border-darazOrange' : 'bg-white text-gray-700 border-gray-200'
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
