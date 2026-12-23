import React, { useState } from "react";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminOverview from "../components/admin/AdminOverview";
import AdminProductForm from "../components/admin/AdminProductForm";
import AdminOrderManager from "../components/admin/AdminOrderManager";
import AdminCouponManager from "../components/admin/AdminCouponManager";
import AdminCustomerManager from "../components/admin/AdminCustomerManager";
import AdminChatManager from "../components/admin/AdminChatManager";
import AdminSettingsTab from "../components/admin/AdminSettingsTab";
import AdminCustomRequestManager from "../components/admin/AdminCustomRequestManager";
import UserAvatar from "../components/common/UserAvatar";
import { uploadToCloudinary } from "../utils/uploadImage";
import { api } from "../api";

// ল্যাপটপ ও ডেস্কটপের জন্য কম্প্যাক্ট ও স্টিকি-সাইডবার AdminDashboardPage
export default function AdminDashboardPage({
  user,
  onUserUpdated,
  storeSettings,
  onSettingsSaved,
  products,
  orders,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onDeliverOrder,
  onExitAdmin,
  onLogout,
}) {
  const [activeTab, setActiveTab] = useState(
    () => localStorage.getItem("ogs_admin_tab") || "overview",
  );

  React.useEffect(() => {
    localStorage.setItem("ogs_admin_tab", activeTab);
  }, [activeTab]);

  React.useEffect(() => {
    const onTabEvent = (e) => {
      if (e.detail?.role === "admin" && e.detail?.tab)
        setActiveTab(e.detail.tab);
    };
    window.addEventListener("ogs-switch-tab", onTabEvent);
    return () => window.removeEventListener("ogs-switch-tab", onTabEvent);
  }, []);

  const [searchQuery, setSearchQuery] = useState("");

  const todayDate = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  const filteredOrders = orders.filter(
    (o) =>
      o.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.buyerEmail?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleAdminPhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadToCloudinary(file);
      const res = await api.updateProfile({
        name: user?.name || "OGS Admin",
        avatar: url,
      });
      if (res.user) {
        localStorage.setItem("ogs_user", JSON.stringify(res.user));
        if (onUserUpdated) onUserUpdated(res.user);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 my-4 animate-fade-up">
      <div className="flex flex-col lg:flex-row gap-4 items-start">
        <div className="w-full lg:w-56 lg:sticky lg:top-24 shrink-0">
          <AdminSidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            counts={{
              products: products.length,
              orders: orders.length,
              pendingOrders: orders.filter((o) => o.status !== "Delivered")
                .length,
            }}
            onExitAdmin={onExitAdmin}
            onLogout={onLogout}
          />
        </div>

        <div className="flex-1 flex flex-col min-w-0 w-full space-y-3.5">
          {/* কম্প্যাক্ট টপ হেডার বার */}
          <header className="bg-white rounded-xl border border-gray-200 shadow-xs px-4 py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h2 className="text-base font-extrabold text-gray-900 capitalize leading-tight">
                {activeTab === "overview"
                  ? "Overview / Dashboard"
                  : `${activeTab} Management`}
              </h2>
              <p className="text-[11px] text-gray-400">{todayDate}</p>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="🔍 Search orders, products..."
                className="w-full sm:w-56 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500"
              />

              <label
                title="Click to upload Admin Photo"
                className="hidden md:flex items-center gap-2 pl-2.5 border-l border-gray-200 shrink-0 cursor-pointer group"
              >
                <UserAvatar user={user} sizeClass="w-8 h-8" />
                <div className="text-[11px]">
                  <div className="font-bold text-gray-900 leading-none group-hover:text-indigo-600">
                    {user?.name || "OGS Admin"}
                  </div>
                  <span className="text-[10px] text-indigo-600 font-semibold">
                    📷 Photo
                  </span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAdminPhotoChange}
                />
              </label>
            </div>
          </header>

          {/* ডায়নামিক ট্যাব ভিউ */}
          <div key={activeTab} className="flex-1 animate-fade-up">
            {activeTab === "overview" && (
              <AdminOverview
                products={filteredProducts}
                orders={filteredOrders}
                onViewAllOrders={() => setActiveTab("orders")}
              />
            )}
            {activeTab === "products" && (
              <AdminProductForm
                products={filteredProducts}
                onAddProduct={onAddProduct}
                onUpdateProduct={onUpdateProduct}
                onDeleteProduct={onDeleteProduct}
              />
            )}
            {activeTab === "orders" && (
              <AdminOrderManager
                orders={filteredOrders}
                onDeliverOrder={onDeliverOrder}
              />
            )}
            {activeTab === "coupons" && <AdminCouponManager />}
            {activeTab === "customers" && <AdminCustomerManager />}
            {activeTab === "chats" && <AdminChatManager />}
            {activeTab === "settings" && (
              <AdminSettingsTab
                settings={storeSettings}
                onSettingsSaved={onSettingsSaved}
              />
            )}
            {activeTab === "requests" && <AdminCustomRequestManager />}
          </div>
        </div>
      </div>
    </div>
  );
}
