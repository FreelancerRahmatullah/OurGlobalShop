import React, { useState, useEffect } from 'react';

// এক ক্লিকেই Light ও Midnight Dark Mode পরিবর্তনের বাটন
export default function ThemeToggle() {
  const [dark, setDark] = useState(() => localStorage.getItem('ogs_theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('ogs-dark', dark);
    localStorage.setItem('ogs_theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark(!dark)}
      title={dark ? 'Switch to Light Mode' : 'Switch to Midnight Dark Mode'}
      className="bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold px-2 py-0.5 rounded border border-white/20 cursor-pointer transition-colors"
    >
      {dark ? '☀️ Light' : '🌙 Dark'}
    </button>
  );
}
