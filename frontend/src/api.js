const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// ব্রাউজার ইউনিক ফিঙ্গারপ্রিন্ট জেনারেটর
const getDeviceFp = () => {
  let fp = localStorage.getItem("ogs_dfp");
  if (!fp) {
    fp = btoa(`${navigator.userAgent.slice(0, 30)}|${screen.width}x${screen.height}|${Intl.DateTimeFormat().resolvedOptions().timeZone}`).slice(0, 32);
    localStorage.setItem("ogs_dfp", fp);
  }
  return fp;
};

// সিকিউরিটি হেডার ও Fiverr Demo Sandbox সুরক্ষাসহ API হেল্পার
const req = async (path, method = "GET", body = null, auth = false) => {
  const token = localStorage.getItem("ogs_token");

  // ডেমো মোডে থাকলে কোনো Add/Update/Delete ডাটাবেজে যাবে না (স্ক্রিনে লাইভ কাজ দেখাবে, রিফ্রেশ দিলে সব আগের মতো হবে)
  if (token === "demo-preview-token" && method !== "GET" && !path.includes("/auth/")) {
    return {
      ...(body || {}),
      _id: "demo-" + Date.now(),
      id: "demo-" + Date.now(),
      orderId: body?.orderId || "OGS-DEMO" + Math.floor(100 + Math.random() * 899),
      status: path.includes("/deliver/") ? "Delivered" : body?.status || "Success",
      message: "Demo Sandbox: Action simulated successfully (Database protected)!"
    };
  }

  const headers = {
    "Content-Type": "application/json",
    "x-device-fp": getDeviceFp(),
    "x-req-ts": String(Date.now()),
    ...(auth && token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const res = await fetch(`${API_URL}${path}`, { method, headers, ...(body ? { body: JSON.stringify(body) } : {}) });
  return res.json();
};

export const api = {
  // ১. প্রোডাক্ট API
  getProducts: () => req("/products"),
  addProduct: (data) => req("/products", "POST", data, true),
  updateProduct: (id, data) => req(`/products/${id}`, "PUT", data, true),
  deleteProduct: (id) => req(`/products/${id}`, "DELETE", null, true),

  // ২. Auth ও সিকিউরিটি API
  googleLogin: async (credential, referralCode = "") => {
    let geoInfo = {};
    try {
      const g = await (await fetch("https://ipwho.is")).json();
      if (g?.success !== false) geoInfo = { country: g.country || "United States", address: [g.city, g.region].filter(Boolean).join(", "), zipCode: g.postal || "" };
    } catch {}
    return req("/auth/google", "POST", { credential, referralCode, geoInfo });
  },
  login: (payload) => req("/auth/login", "POST", payload),
  sendOtp: (email) => req("/auth/send-otp", "POST", { email }),
  register: (payload) => req("/auth/register", "POST", payload),
  sendForgotOtp: (email) => req("/auth/forgot-password/send-otp", "POST", { email }),
  resetForgottenPassword: (payload) => req("/auth/forgot-password/reset", "POST", payload),
  updateProfile: (payload) => req("/auth/profile", "PUT", payload, true),
  changePassword: (payload) => req("/auth/change-password", "PUT", payload, true),

  // ৩. অর্ডার ও গেস্ট ট্র্যাকিং API
  createOrder: (data) => req("/orders", "POST", data),
  trackOrder: (orderId, email) => req("/orders/track", "POST", { orderId, email }),
  getBuyerOrders: (email) => req(`/orders/my/${email}`, "GET", null, true),
  getAdminOrders: () => req("/orders/admin/all", "GET", null, true),
  deliverOrder: (orderId, credentials) => req(`/orders/admin/deliver/${orderId}`, "PUT", { credentials }, true),
  deleteOrder: (orderId) => req(`/orders/${orderId}`, "DELETE", null, true),

  // ৪. লাইভ চ্যাট API
  sendChat: (payload) => req("/chat/send", "POST", payload),
  getChatSession: (id) => req(`/chat/${id}`),
  getAllChats: () => req("/chat/admin/all", "GET", null, true),
  replyChat: (id, text) => req(`/chat/admin/reply/${id}`, "POST", { text }, true),
  resolveChat: (id) => req(`/chat/admin/resolve/${id}`, "PUT", null, true),

  // ৫. কুপন ও রিভিউ API
  generateCoupon: (email) => req("/coupons/generate", "POST", { email }),
  validateCoupon: (code, buyerEmail) => req("/coupons/validate", "POST", { code, buyerEmail }),
  getAdminCoupons: () => req("/coupons/admin/all", "GET", null, true),
  createAdminCoupon: (payload) => req("/coupons/admin/create", "POST", payload, true),
  deleteAdminCoupon: (id) => req(`/coupons/admin/${id}`, "DELETE", null, true),
  getReviews: () => req("/reviews"),
  submitReview: (payload) => req("/reviews", "POST", payload, true),

  // ৬. স্টোর সেটিংস, কাস্টমার রিমুভ ও সাপোর্ট টিকেট API
  getStoreSettings: () => req("/settings"),
  updateStoreSettings: (payload) => req("/settings", "PUT", payload, true),
  getAllCustomers: () => req("/auth/customers", "GET", null, true),
  getAdminCustomers: () => req("/admin/customers", "GET", null, true),
  deleteCustomer: (id) => req(`/admin/customers/${id}`, "DELETE", null, true),
  submitCustomRequest: (payload) => req("/custom-requests", "POST", payload),
  getAdminCustomRequests: () => req("/custom-requests/admin/all", "GET", null, true),
  markCustomRequestContacted: (id) => req(`/custom-requests/admin/${id}`, "PUT", null, true),
  deleteCustomRequest: (id) => req(`/custom-requests/admin/${id}`, "DELETE", null, true),
};
