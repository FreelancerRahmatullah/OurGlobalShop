import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';

// Alt+K শর্টকাটে ওপেন হওয়া Next-Gen Spotlight Command Palette
export default function CommandPalette() {
  const { products, navigateTo, setActiveProduct, user, setAuthOpen } = useStore();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!open) return null;

  const quickActions = [
    { label: '🏠 Go to Store Home', run: () => navigateTo('store') },
    { label: '📦 Track an Order', run: () => navigateTo('track') },
    { label: '📚 Read Setup Guides', run: () => navigateTo('guides') },
    { label: '💬 Contact Support Desk', run: () => navigateTo('contact') },
    {
      label: user ? '👤 Open My Dashboard' : '🔐 Sign In / Create Account',
      run: () => (user ? navigateTo(user.role === 'admin' ? 'admin' : 'buyer') : setAuthOpen(true))
    }
  ];

  const matchedProducts = search.trim()
    ? products.filter((p) => p.title.toLowerCase().includes(search.toLowerCase())).slice(0, 4)
    : [];

  return (
    <div onClick={() => setOpen(false)} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center pt-20 p-4">
      <div onClick={(e) => e.stopPropagation()} className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-fade-up text-xs">
        <div className="p-3 border-b border-gray-100 flex items-center gap-2">
          <span>⚡</span>
          <input
            autoFocus
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Type a command or search any service... (ESC to close)"
            className="w-full bg-transparent focus:outline-none text-xs font-semibold text-gray-900"
          />
        </div>

        <div className="p-2 max-h-72 overflow-y-auto divide-y divide-gray-100">
          <div className="pb-1">
            <span className="px-2.5 py-1 text-[10px] font-extrabold text-gray-400 uppercase block">Quick Navigation</span>
            {quickActions.map((act) => (
              <button
                key={act.label}
                type="button"
                onClick={() => { act.run(); setOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-indigo-50 font-bold text-gray-800 cursor-pointer flex justify-between"
              >
                <span>{act.label}</span>
                <span className="text-gray-400">↵</span>
              </button>
            ))}
          </div>

          {matchedProducts.length > 0 && (
            <div className="pt-1">
              <span className="px-2.5 py-1 text-[10px] font-extrabold text-gray-400 uppercase block">Matching Solutions</span>
              {matchedProducts.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => { setActiveProduct(p); navigateTo('details'); setOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-orange-50 font-bold text-gray-900 cursor-pointer flex justify-between"
                >
                  <span className="truncate">{p.title}</span>
                  <span className="text-darazOrange font-black ml-2">${p.price}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
