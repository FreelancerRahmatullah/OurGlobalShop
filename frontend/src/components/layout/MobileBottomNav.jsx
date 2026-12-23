import React from 'react';
import { useStore } from '../../context/StoreContext';
import { scrollToSection } from '../../utils/scrollToSection';

// মোবাইল স্ক্রিনের জন্য নেটিভ অ্যাপ-স্টাইল স্টিকি বটম নেভিগেশন বার (Active Highlight সহ)
export default function MobileBottomNav() {
  const { user, viewMode, navigateTo, setAuthOpen, cart, setCartOpen } = useStore();
  const cartCount = cart.reduce((sum, i) => sum + (i.qty || 1), 0);

  const navItems = [
    { id: 'store', label: 'Home', icon: '🏠', action: () => { navigateTo('store'); window.scrollTo({ top: 0, behavior: 'smooth' }); } },
    { id: 'catalog', label: 'Services', icon: '⚡', action: () => { navigateTo('store'); setTimeout(() => scrollToSection('catalog'), 60); } },
    { id: 'guides', label: 'Guides', icon: '📚', action: () => navigateTo('guides') },
    {
      id: 'cart',
      label: 'Cart',
      icon: '🛒',
      badge: cartCount,
      action: () => (user?.role === 'admin' ? navigateTo('admin') : setCartOpen(true))
    },
    {
      id: 'account',
      label: user ? (user.role === 'admin' ? 'Admin' : 'Account') : 'Sign In',
      icon: '👤',
      action: () => (user ? navigateTo(user.role === 'admin' ? 'admin' : 'buyer') : setAuthOpen(true))
    }
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 px-2 py-1.5 flex justify-around items-center shadow-lg">
      {navItems.map((item) => {
        const active =
          item.id === 'account'
            ? viewMode === 'buyer' || viewMode === 'admin'
            : viewMode === item.id;

        return (
          <button
            key={item.id}
            type="button"
            onClick={item.action}
            className={`relative flex flex-col items-center justify-center px-2 py-1 rounded-lg text-[10px] font-extrabold transition-colors cursor-pointer ${
              active ? 'text-darazOrange' : 'text-gray-600 hover:text-indigo-600'
            }`}
          >
            <span className="text-base leading-none mb-0.5">{item.icon}</span>
            <span>{item.label}</span>
            {item.badge > 0 && (
              <span className="absolute top-0 right-1 bg-darazOrange text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
