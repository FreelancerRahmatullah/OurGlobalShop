import React from 'react';
import CategorySidebar from '../components/home/CategorySidebar';
import Hero from '../components/home/Hero';
import ProductGrid from '../components/home/ProductGrid';
import TrustSection from '../components/home/TrustSection';
import BuyerReviews from '../components/home/BuyerReviews';
import FaqSection from '../components/home/FaqSection';
import { useStore } from '../context/StoreContext';

// লগইন ছাড়া কার্ট বা অর্ডার ব্লক করা ও স্থির ক্যাটাগরি সাইডবারসহ HomePage
export default function HomePage() {
  const {
    products,
    selectedCategory,
    setSelectedCategory,
    setActiveProduct,
    navigateTo,
    addToCart,
    wishlist,
    toggleWishlist,
    user,
    setAuthOpen,
    notify
  } = useStore();

  return (
    <>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 my-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3">
          <CategorySidebar selectedCategory={selectedCategory} onSelectCategory={(cat) => setSelectedCategory(cat)} />
        </div>

        <div className="lg:col-span-9 space-y-6 min-w-0">
          <Hero onOpenContact={() => navigateTo('contact')} />
          <ProductGrid
            products={products}
            selectedCategory={selectedCategory}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            onQuickAddCart={(prod) => {
              if (!user) {
                notify('Please Sign In or Create an Account first!', 'warning');
                return setAuthOpen(true);
              }
              if (user.role === 'admin') {
                return notify('Admin accounts cannot place orders.', 'error');
              }
              addToCart(prod);
            }}
            onSelectProduct={(prod) => {
              setActiveProduct(prod);
              navigateTo('details');
            }}
          />
        </div>
      </div>

      <TrustSection />
      <BuyerReviews />
      <FaqSection />
    </>
  );
}
