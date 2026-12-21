import React from 'react';

// ছবি আপলোড করা থাকলে ছবি দেখাবে, না থাকলে ডিফল্ট প্রোফাইল আইকন দেখাবে
export default function UserAvatar({ user, sizeClass = 'w-8 h-8' }) {
  if (user?.avatar) {
    return (
      <img
        src={user.avatar}
        alt={user.name || 'User'}
        className={`${sizeClass} rounded-full object-cover border border-white/30 shrink-0`}
      />
    );
  }

  return (
    <div className={`${sizeClass} rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0`}>
      <svg className="w-3/5 h-3/5 fill-current" viewBox="0 0 24 24">
        <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
      </svg>
    </div>
  );
}
