const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// লোকাল স্টোরেজ থেকে JWT টোকেন হেডার নেওয়ার হেল্পার
const getAuthHeaders = () => {
  const token = localStorage.getItem("ogs_token");
  return token
    ? { "Content-Type": "application/json", Authorization: `Bearer ${token}` }
    : { "Content-Type": "application/json" };
};

export const api = {
  // ১. প্রোডাক্ট API
  getProducts: async () => {
    const res = await fetch(`${API_URL}/products`);
    return res.json();
  },
  addProduct: async (productData) => {
    const res = await fetch(`${API_URL}/products`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(productData),
    });
    return res.json();
  },
  updateProduct: async (id, productData) => {
    const res = await fetch(`${API_URL}/products/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(productData),
    });
    return res.json();
  },
  deleteProduct: async (id) => {
    const res = await fetch(`${API_URL}/products/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  // ২. Auth (Google Login, Email Login, OTP Sign-Up & Forgot Password)
  googleLogin: async (credential, referralCode = "") => {
    let geoInfo = {};
    try {
      const geoUrl = ["https://ipapi", "co/json/"].join(".");
      const geoRes = await fetch(geoUrl);
      if (geoRes.ok) {
        const g = await geoRes.json();
        geoInfo = {
          country: g.country_name || "United States",
          address: [g.city, g.region].filter(Boolean).join(", "),
          zipCode: g.postal || "",
        };
      }
    } catch {}

    const res = await fetch(`${API_URL}/auth/google`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ credential, referralCode, geoInfo }),
    });
    return res.json();
  },

  login: async (payload) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.json();
  },
  sendOtp: async (email) => {
    const res = await fetch(`${API_URL}/auth/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    return res.json();
  },
  register: async (payload) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.json();
  },
  sendForgotOtp: async (email) => {
    const res = await fetch(`${API_URL}/auth/forgot-password/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    return res.json();
  },
  resetForgottenPassword: async (payload) => {
    const res = await fetch(`${API_URL}/auth/forgot-password/reset`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.json();
  },
  updateProfile: async (payload) => {
    const res = await fetch(`${API_URL}/auth/profile`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },
  changePassword: async (payload) => {
    const res = await fetch(`${API_URL}/auth/change-password`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  // ৩. অর্ডার ও গেস্ট ট্র্যাকিং API
  createOrder: async (orderData) => {
    const res = await fetch(`${API_URL}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });
    return res.json();
  },
  trackOrder: async (orderId, email) => {
    const res = await fetch(`${API_URL}/orders/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, email }),
    });
    return res.json();
  },
  getBuyerOrders: async (email) => {
    const res = await fetch(`${API_URL}/orders/my/${email}`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },
  getAdminOrders: async () => {
    const res = await fetch(`${API_URL}/orders/admin/all`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },
  deliverOrder: async (orderId, credentials) => {
    const res = await fetch(`${API_URL}/orders/admin/deliver/${orderId}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify({ credentials }),
    });
    return res.json();
  },
  deleteOrder: async (orderId) => {
    const res = await fetch(`${API_URL}/orders/${orderId}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  // ৪. লাইভ চ্যাট API
  sendChat: async (payload) => {
    const res = await fetch(`${API_URL}/chat/send`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.json();
  },
  getChatSession: async (sessionId) => {
    const res = await fetch(`${API_URL}/chat/${sessionId}`);
    return res.json();
  },
  getAllChats: async () => {
    const res = await fetch(`${API_URL}/chat/admin/all`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },
  replyChat: async (sessionId, text) => {
    const res = await fetch(`${API_URL}/chat/admin/reply/${sessionId}`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({ text }),
    });
    return res.json();
  },
  resolveChat: async (sessionId) => {
    const res = await fetch(`${API_URL}/chat/admin/resolve/${sessionId}`, {
      method: "PUT",
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  // ৫. কুপন, রিভিউ, কাস্টমার ও স্টোর সেটিংস API
  generateCoupon: async (email) => {
    const res = await fetch(`${API_URL}/coupons/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    return res.json();
  },
  validateCoupon: async (code, buyerEmail) => {
    const res = await fetch(`${API_URL}/coupons/validate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, buyerEmail }),
    });
    return res.json();
  },
  getAdminCoupons: async () => {
    const res = await fetch(`${API_URL}/coupons/admin/all`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },
  createAdminCoupon: async (payload) => {
    const res = await fetch(`${API_URL}/coupons/admin/create`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },
  deleteAdminCoupon: async (id) => {
    const res = await fetch(`${API_URL}/coupons/admin/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    return res.json();
  },
  getReviews: async () => {
    const res = await fetch(`${API_URL}/reviews`);
    return res.json();
  },
  submitReview: async (payload) => {
    const res = await fetch(`${API_URL}/reviews`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },
  getStoreSettings: async () => {
    const res = await fetch(`${API_URL}/settings`);
    return res.json();
  },
  updateStoreSettings: async (payload) => {
    const res = await fetch(`${API_URL}/settings`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return res.json();
  },
  getAllCustomers: async () => {
    const res = await fetch(`${API_URL}/auth/customers`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },
  submitCustomRequest: async (payload) => {
    const res = await fetch(`${API_URL}/custom-requests`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.json();
  },
  getAdminCustomRequests: async () => {
    const res = await fetch(`${API_URL}/custom-requests/admin/all`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },
  markCustomRequestContacted: async (id) => {
    const res = await fetch(`${API_URL}/custom-requests/admin/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
    });
    return res.json();
  },
  deleteCustomRequest: async (id) => {
    const res = await fetch(`${API_URL}/custom-requests/admin/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    return res.json();
  },
};
