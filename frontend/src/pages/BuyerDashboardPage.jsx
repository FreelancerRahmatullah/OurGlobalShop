import React, { useState } from "react";
import BuyerSidebar from "../components/buyer/BuyerSidebar";
import BuyerOrderList from "../components/buyer/BuyerOrderList";
import BuyerProfileTab from "../components/buyer/BuyerProfileTab";
import BuyerSecurityTab from "../components/buyer/BuyerSecurityTab";
import BuyerPaymentTab from "../components/buyer/BuyerPaymentTab";
import UserAvatar from "../components/common/UserAvatar";

// ১০০% রিয়েল ও প্রফেশনাল কাস্টমার ড্যাশবোর্ড পেজ
export default function BuyerDashboardPage({
  user,
  orders,
  onLogout,
  onBackToShop,
  onUserUpdated,
}) {
  const [activeTab, setActiveTab] = useState("orders");
  const [preferredPay, setPreferredPay] = useState("Paddle Global Checkout");

  const deliveredCount = orders.filter((o) => o.status === "Delivered").length;
  const totalSpent = orders.reduce(
    (sum, o) => sum + (Number(o.amount) || 0),
    0,
  );

  return (
    <section className="max-w-7xl mx-auto px-4 my-6 animate-fade-up">
      {/* Breadcrumb Navigation */}
      <div className="flex flex-wrap justify-between items-center gap-2 mb-5 text-xs">
        <div className="flex items-center gap-2 text-gray-500">
          <button
            onClick={onBackToShop}
            className="hover:text-indigo-600 font-semibold cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <span>Account</span>
          <span>/</span>
          <span className="text-gray-900 font-bold capitalize">
            {activeTab === "orders" ? "Order History" : activeTab}
          </span>
        </div>

        <button
          onClick={onBackToShop}
          className="bg-darazOrange hover:bg-orange-600 text-white font-bold px-4 py-2 rounded-lg shadow-xs cursor-pointer"
        >
          + Browse More Accounts
        </button>
      </div>

      {/* ২-কলাম ড্যাশবোর্ড লেআউট */}
      <div className="flex flex-col lg:flex-row gap-6">
        <BuyerSidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onLogout={onLogout}
        />

        <div className="flex-1 space-y-6 min-w-0">
          {/* Top Profile Summary + Quick Metrics */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-indigo-600 text-white font-black text-xl flex items-center justify-center shadow-sm shrink-0">
                  <UserAvatar user={user} sizeClass="w-14 h-14" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-gray-900">
                    {user.name}
                  </h2>
                  <p className="text-xs text-gray-500">
                    {user.email} • {user.country || "Global Buyer"}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start sm:items-end gap-1.5">
                <button
                  onClick={() => setActiveTab("profile")}
                  className="border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold px-3.5 py-1.5 rounded-lg cursor-pointer"
                >
                  Edit Profile
                </button>
                <span className="bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                  ★ Verified Global Member
                </span>
              </div>
            </div>

            {/* 3 Quick Buyer Stats */}
            <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-gray-100 text-center sm:text-left">
              <div className="bg-gray-50 p-3 rounded-lg">
                <span className="text-[11px] text-gray-400 block">
                  Total Orders
                </span>
                <strong className="text-base font-black text-gray-900">
                  {orders.length}
                </strong>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <span className="text-[11px] text-gray-400 block">
                  Delivered Accounts
                </span>
                <strong className="text-base font-black text-emerald-600">
                  {deliveredCount}
                </strong>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <span className="text-[11px] text-gray-400 block">
                  Total Spent
                </span>
                <strong className="text-base font-black text-indigo-600">
                  ${totalSpent.toFixed(2)}
                </strong>
              </div>
            </div>
          </div>

          {/* ডায়নামিক ট্যাব ভিউ */}
          {activeTab === "orders" && <BuyerOrderList orders={orders} />}
          {activeTab === "profile" && (
            <BuyerProfileTab user={user} onUserUpdated={onUserUpdated} />
          )}
          {activeTab === "security" && (
            <BuyerSecurityTab user={user} onUserUpdated={onUserUpdated} />
          )}

          {activeTab === "payments" && (
            <BuyerPaymentTab
              user={user}
              orders={orders}
              onUserUpdated={onUserUpdated}
            />
          )}
        </div>
      </div>
    </section>
  );
}
