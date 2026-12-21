import React, { createContext, useContext } from 'react';
import { useStoreManager } from '../hooks/useStoreManager';

// গ্লোবাল স্টোর কনটেক্সট তৈরি করা হচ্ছে যাতে কোনো প্রপস পাস করতে না হয়
const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const store = useStoreManager();

  // পেজ পরিবর্তন করে উপরে স্ক্রল করার ফাংশন
  const navigateTo = (page) => {
    store.setViewMode(page);
    window.scrollTo(0, 0);
  };

  return (
    <StoreContext.Provider value={{ ...store, navigateTo }}>
      {children}
    </StoreContext.Provider>
  );
}

// যেকোনো কম্পোনেন্ট থেকে সরাসরি ডাটা নেওয়ার হুক
export const useStore = () => useContext(StoreContext);
