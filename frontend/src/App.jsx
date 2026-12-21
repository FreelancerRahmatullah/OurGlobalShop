import React from 'react';
import { StoreProvider } from './context/StoreContext';
import MainLayout from './components/layout/MainLayout';
import CookieBanner from './components/common/CookieBanner';
import ErrorBoundary from './components/common/ErrorBoundary';
import BackToTop from './components/common/BackToTop';

// ErrorBoundary, BackToTop ও CookieBanner সহ ক্লিন App.jsx
export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <MainLayout />
        <BackToTop />
        <CookieBanner />
      </StoreProvider>
    </ErrorBoundary>
  );
}
