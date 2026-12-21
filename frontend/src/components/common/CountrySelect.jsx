import React, { useState, useRef, useEffect } from 'react';
import { ALL_COUNTRIES } from '../../data/countriesList';

// বিশ্বের সব দেশের নাম সার্চ করে সিলেক্ট করার প্রফেশনাল ড্রপডাউন
export default function CountrySelect({ value, onChange, className = '' }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedObj =
    ALL_COUNTRIES.find((c) => c.name.toLowerCase() === String(value || '').toLowerCase()) || {
      name: value || 'United States',
      flag: '🌍'
    };

  const filtered = ALL_COUNTRIES.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => {
          setOpen(!open);
          setSearch('');
        }}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white flex items-center justify-between text-left text-xs font-semibold text-gray-800 hover:border-indigo-500 cursor-pointer"
      >
        <span className="truncate flex items-center gap-1.5">
          <span>{selectedObj.flag}</span>
          <span>{selectedObj.name}</span>
        </span>
        <span className="text-gray-400 text-[10px] ml-2">▼</span>
      </button>

      {open && (
        <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 overflow-hidden animate-fade-up">
          <div className="p-2 border-b border-gray-100 bg-gray-50">
            <input
              type="text"
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="🔍 Search country..."
              className="w-full bg-white border border-gray-300 rounded-md px-2.5 py-1.5 text-xs focus:outline-none focus:border-indigo-500"
            />
          </div>

          <ul className="max-h-48 overflow-y-auto divide-y divide-gray-50 text-xs">
            {filtered.length === 0 ? (
              <li className="p-3 text-center text-gray-400">No country found</li>
            ) : (
              filtered.map((c) => {
                const isSelected = c.name === selectedObj.name;
                return (
                  <li
                    key={c.name}
                    onClick={() => {
                      onChange(c.name);
                      setOpen(false);
                      setSearch('');
                    }}
                    className={`px-3 py-2 flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-50 text-indigo-600 font-extrabold'
                        : 'text-gray-700 hover:bg-gray-50 font-medium'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span>{c.flag}</span>
                      <span>{c.name}</span>
                    </span>
                    {isSelected && <span className="text-indigo-600 font-bold">✓</span>}
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
