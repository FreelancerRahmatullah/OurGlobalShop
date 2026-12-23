import React from "react";
import CategorySidebar from "../components/home/CategorySidebar";
import Hero from "../components/home/Hero";
import LiveDemandTicker from "../components/home/LiveDemandTicker";
import SmartIntentBar from "../components/home/SmartIntentBar";
import ProductGrid from "../components/home/ProductGrid";
import HowItWorksSection from "../components/home/HowItWorksSection";
import TrustTransparencyBar from "../components/home/TrustTransparencyBar";
import TrustSection from "../components/home/TrustSection";
import RoiCalculatorSection from "../components/home/RoiCalculatorSection";
import WhyChooseComparison from "../components/home/WhyChooseComparison";
import BuyerReviews from "../components/home/BuyerReviews";
import FaqSection from "../components/home/FaqSection";
import { useStore } from "../context/StoreContext";

// HowItWorks, SmartIntentBar, Compliance Ledger, ROI Calculator ও লগইন প্রোটেকশনসহ HomePage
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
    notify,
  } = useStore();

  // লগইন ও রোল চেক হেল্পার
  const checkBuyer = (action) => {
    if (!user) {
      notify("Please Sign In or Create an Account first!", "warning");
      return setAuthOpen(true);
    }
    if (user.role === "admin") {
      return notify("Admin accounts cannot place orders.", "error");
    }
    action();
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 my-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3">
          <CategorySidebar
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        <div className="lg:col-span-9 space-y-5 min-w-0">
          <Hero onOpenContact={() => navigateTo("contact")} />
          <LiveDemandTicker />
          <SmartIntentBar onSelectIntent={setSelectedCategory} />
          <ProductGrid
            products={products}
            selectedCategory={selectedCategory}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            onQuickAddCart={(prod) => checkBuyer(() => addToCart(prod))}
            onSelectProduct={(prod) => {
              setActiveProduct(prod);
              navigateTo("details");
            }}
          />
        </div>
      </div>

      {/* ৩-ধাপের সহজ কেনার প্রক্রিয়া, ট্রাস্ট লেজার ও ক্যালকুলেটর সেকশনসমূহ */}
      <HowItWorksSection />
      <TrustTransparencyBar />
      <TrustSection />
      <RoiCalculatorSection />
      <WhyChooseComparison />
      <BuyerReviews />
      <FaqSection />
    </>
  );
}
