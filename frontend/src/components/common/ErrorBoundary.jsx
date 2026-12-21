import React from 'react';

// লাইভ সাইটে কোনো অপ্রত্যাশিত এরর হলে সাদা স্ক্রিনের বদলে প্রফেশনাল রিকভারি পেজ দেখাবে
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#eff0f5] flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-2xl border border-gray-200 shadow-lg p-6 text-center space-y-3">
            <div className="text-3xl">🛡️</div>
            <h2 className="text-lg font-black text-darazBlue">Something Went Wrong</h2>
            <p className="text-xs text-gray-500">
              A temporary display error occurred. Click below to safely reload OurGlobalShop.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-darazOrange hover:bg-orange-600 text-white font-extrabold text-xs px-5 py-2.5 rounded-lg cursor-pointer"
            >
              ↻ Reload OurGlobalShop
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
