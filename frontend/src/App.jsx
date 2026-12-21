import React from 'react';
import { StoreProvider } from './context/StoreContext';
import MainLayout from './components/layout/MainLayout';

// একদম পরিষ্কার App.jsx — কোনো ডিজাইন বা প্রপস ছাড়াই শুধু মূল কাঠামো
export default function App() {
  return (
    <StoreProvider>
      <MainLayout />
    </StoreProvider>
  );
}
