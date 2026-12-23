import React, { useState } from "react";
import BuyerSidebar from "../components/buyer/BuyerSidebar";
import BuyerOrderList from "../components/buyer/BuyerOrderList";
import BuyerActivityFeed from "../components/buyer/BuyerActivityFeed";
import BuyerWishlistTab from "../components/buyer/BuyerWishlistTab";
import BuyerBillingTab from "../components/buyer/BuyerBillingTab";
import BuyerProfileTab from "../components/buyer/BuyerProfileTab";
import BuyerSecurityTab from "../components/buyer/BuyerSecurityTab";
import BuyerPaymentTab from "../components/buyer/BuyerPaymentTab";
import BuyerReferralCard from "../components/buyer/BuyerReferralCard";
import BuyerLoyaltyBadge from "../components/buyer/BuyerLoyaltyBadge";
import BuyerOnboardingCard from "../components/buyer/BuyerOnboardingCard";
import UserAvatar from "../components/common/UserAvatar";
import { useStore } from "../context/StoreContext";
import { useTabPrivacyBlur } from "../hooks/useTabPrivacyBlur";

// VIP Loyalty Tier, Onboarding Checklist, Activity Timeline ও Privacy Blur সহ কাস্টমার ড্যাশবোর্ড
export default function BuyerDashboardPage({
  user,
  orders,
  onLogout,
  onBackToShop,
  onUserUpdated,
}) {
  useTabPrivacyBlur();

  const [activeTab, setActiveTab] = useState(
    () => localStorage.getItem("ogs_buyer_tab") || "orders"
  );

  React.useEffect(() => {
    localStorage.setItem("ogs_buyer_tab", activeTab);
  }, [activeTab]);

  React.useEffect(() => {
    const onTabEvent = (e) => {
      if (e.detail?.role === "buyer" && e.detail?.tab) setActiveTab(e.detail.tab);
    };
    window.addEventListener("ogs-switch-tab", onTabEvent);
    return () => window.removeEventListener("ogs-switch-tab", onTabEvent);
  }, []);

  const { formatPrice } = useStore();

  const deliveredCount = orders.filter((o) => o.status === "Delivered").length;
  const totalSpent = orders.reduce((sum, o) => sum + (Number(o.amount) || 0), 0);
  const walletBalance = Number(user?.walletBalance || 0);

  const tabTitles = {
    orders: "Order History",
    wishlist: "Saved Wishlist",
    billing: "Billing & Invoices",
    referral: "Refer & Earn",
    profile: "Profile Information",
    payments: "Payment Methods",
    security: "Settings & Security",
  };

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 my-4 animate-fade-up">
      {/* ব্রেডক্রাম্ব ও স্টোর বাটন */}
      <div className="flex flex-wrap justify-between items-center gap-2 mb-3 text-xs">
        <div className="flex items-center gap-1.5 text-gray-500">
          <button onClick={onBackToShop} className="hover:text-indigo-600 font-semibold cursor-pointer">
            Home
          </button>
          <span>/</span>
          <span>Account</span>
          <span>/</span>
          <span className="text-gray-900 font-bold">{tabTitles[activeTab] || activeTab}</span>
        </div>

        <button
          onClick={onBackToShop}
          className="bg-darazOrange hover:bg-orange-600 text-white font-bold px-3.5 py-1.5 rounded-lg text-[11px] shadow-xs cursor-pointer"
        >
          + Browse More Solutions
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 items-start">
        {/* বাম পাশের স্টিকি সাইডবার */}
        <div className="w-full lg:w-56 lg:sticky lg:top-24 shrink-0">
          <BuyerSidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={onLogout} />
        </div>

        <div className="flex-1 space-y-3 min-w-0 w-full">
          {/* প্রোফাইল ও ৪-কার্ড স্ট্যাটাস বার */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-3.5 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-black flex items-center justify-center shrink-0">
                <UserAvatar user={user} sizeClass="w-10 h-10" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-sm sm:text-base font-extrabold text-gray-900 leading-none">
                    {user.name}
                  </h2>
                  <span className="bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    ★ Verified Member
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mt-1">
                  {user.email} • {user.country || "Global Buyer"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 w-full xl:w-auto text-center">
              <div className="bg-gray-50 border border-gray-100 px-2.5 py-1.5 rounded-lg">
                <span className="text-[10px] text-gray-400 block">Orders</span>
                <strong className="text-xs sm:text-sm font-black text-gray-900">{orders.length}</strong>
              </div>
              <div className="bg-gray-50 border border-gray-100 px-2.5 py-1.5 rounded-lg">
                <span className="text-[10px] text-gray-400 block">Delivered</span>
                <strong className="text-xs sm:text-sm font-black text-emerald-600">{deliveredCount}</strong>
              </div>
              <div className="bg-gray-50 border border-gray-100 px-2.5 py-1.5 rounded-lg">
                <span className="text-[10px] text-gray-400 block">Spent</span>
                <strong className="text-xs sm:text-sm font-black text-indigo-600">{formatPrice(totalSpent)}</strong>
              </div>
              <div
                onClick={() => setActiveTab("referral")}
                title="Click to view Refer & Earn Wallet"
                className="bg-emerald-50/70 border border-emerald-200 px-2.5 py-1.5 rounded-lg cursor-pointer hover:bg-emerald-100/70 transition-colors"
              >
                <span className="text-[10px] text-emerald-700 font-bold block">Wallet</span>
                <strong className="text-xs sm:text-sm font-black text-emerald-700">{formatPrice(walletBalance)}</strong>
              </div>
            </div>
          </div>

          {/* VIP Loyalty Tier ও ৪-ধাপের Onboarding Checklist */}
          <BuyerLoyaltyBadge totalSpent={totalSpent} />
          <BuyerOnboardingCard user={user} orders={orders} onGoTab={setActiveTab} />

          {/* ডায়নামিক ট্যাব ভিউ */}
          <div key={activeTab} className="animate-fade-up space-y-3">
            {activeTab === "orders" && (
              <>
                <BuyerOrderList orders={orders} />
                <BuyerActivityFeed orders={orders} />
              </>
            )}
            {activeTab === "wishlist" && <BuyerWishlistTab />}
            {activeTab === "billing" && <BuyerBillingTab user={user} orders={orders} />}
            {activeTab === "referral" && <BuyerReferralCard user={user} />}
            {activeTab === "profile" && <BuyerProfileTab user={user} onUserUpdated={onUserUpdated} />}
            {activeTab === "payments" && <BuyerPaymentTab user={user} onUserUpdated={onUserUpdated} />}
            {activeTab === "security" && <BuyerSecurityTab user={user} onUserUpdated={onUserUpdated} />}
          </div>
        </div>
      </div>
    </section>
  );
}
