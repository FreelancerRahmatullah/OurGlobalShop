import React from 'react';
import { StoreProvider } from './context/StoreContext';
import MainLayout from './components/layout/MainLayout';
import CookieBanner from './components/common/CookieBanner';
import ErrorBoundary from './components/common/ErrorBoundary';
import BackToTop from './components/common/BackToTop';
import ReadingProgressBar from './components/common/ReadingProgressBar';
import CommandPalette from './components/common/CommandPalette';

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <ReadingProgressBar />
        <MainLayout />
        <CommandPalette />
        <BackToTop />
        <CookieBanner />
      </StoreProvider>
    </ErrorBoundary>
  );
}
