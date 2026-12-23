import { useState, useEffect } from "react";
import { initialProducts } from "../data/initialProducts";
import { api } from "../api";

// আন্তর্জাতিক কারেন্সি এক্সচেঞ্জ রেট (Base: USD)
const CURRENCY_CONFIG = {
  USD: { symbol: "$", rate: 1, flag: "🇺🇸" },
  EUR: { symbol: "€", rate: 0.92, flag: "🇪🇺" },
  GBP: { symbol: "£", rate: 0.79, flag: "🇬🇧" },
  CAD: { symbol: "C$", rate: 1.38, flag: "🇨🇦" },
  AUD: { symbol: "A$", rate: 1.52, flag: "🇦🇺" },
};

export function useStoreManager() {
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [checkoutProduct, setCheckoutProduct] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);

  // রেফারেল লিংক (?ref=CODE) দিয়ে সাইটে ঢুকলে অটোমেটিক Sign-Up মোডাল ওপেন হবে
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const refCode = params.get("ref")?.trim().toUpperCase();
    const savedUser = localStorage.getItem("ogs_user");
    if (refCode) {
      localStorage.setItem("ogs_ref_code", refCode);
      if (!savedUser) {
        setAuthOpen(true);
      }
    }
  }, []);

  // মাল্টি-কারেন্সি স্টেট
  const [currency, setCurrency] = useState(
    () => localStorage.getItem("ogs_currency") || "USD",
  );

  useEffect(() => {
    localStorage.setItem("ogs_currency", currency);
  }, [currency]);

  const formatPrice = (usdAmount) => {
    const cfg = CURRENCY_CONFIG[currency] || CURRENCY_CONFIG.USD;
    const converted = Number(usdAmount || 0) * cfg.rate;
    return `${cfg.symbol}${converted.toFixed(2)}`;
  };

  // প্রফেশনাল নোটিফিকেশন ব্যানার স্টেট
  const [notice, setNotice] = useState(null);
  const notify = (text, type = "success") => {
    setNotice({ text, type });
    setTimeout(() => setNotice(null), 3200);
  };

  const [storeSettings, setStoreSettings] = useState({
    whatsappNumber: "8801774060159",
    telegramUsername: "rahmat597306",
    supportEmail: "support@ourglobalshop.com",
    usdtWallet: import.meta.env.VITE_USDT_WALLET || "",
    announcementText: "Instant Digital Delivery • 24/7 Support",
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("ogs_user");
    return saved ? JSON.parse(saved) : null;
  });

  // পেজ রিফ্রেশ করলে বর্তমান পেজ ধরে রাখার স্টেট
  const [viewMode, setViewMode] = useState(() => {
    const savedUser = JSON.parse(localStorage.getItem("ogs_user") || "null");
    const savedView = localStorage.getItem("ogs_view_mode") || "store";
    if ((savedView === "admin" || savedView === "buyer") && !savedUser)
      return "store";
    if (
      savedView === "details" &&
      !localStorage.getItem("ogs_active_product") &&
      !new URLSearchParams(window.location.search).get("product")
    )
      return "store";
    return savedView;
  });

  const [activeProduct, setActiveProduct] = useState(() => {
    const savedProd = localStorage.getItem("ogs_active_product");
    return savedProd ? JSON.parse(savedProd) : null;
  });

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("ogs_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [cartOpen, setCartOpen] = useState(false);

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("ogs_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  // ব্রাউজার রিফ্রেশ (F5) করলেও যেন একই পেজ (guides সহ) ওপেন থাকে তার লজিক
  useEffect(() => {
    localStorage.setItem("ogs_view_mode", viewMode);
    const currentHash = window.location.hash.replace("#", "");
    if (viewMode === "store") {
      if (currentHash && currentHash !== "catalog") {
        window.history.replaceState(null, "", window.location.pathname);
      }
    } else if (currentHash !== viewMode) {
      window.history.replaceState(null, "", `#${viewMode}`);
    }
  }, [viewMode]);

  useEffect(() => {
    const hashPage = window.location.hash.replace("#", "");
    const validPages = [
      "details",
      "about",
      "contact",
      "guides",
      "terms",
      "privacy",
      "refund",
      "track",
      "buyer",
      "admin",
    ];
    if (validPages.includes(hashPage)) {
      const savedUser = JSON.parse(localStorage.getItem("ogs_user") || "null");
      if ((hashPage === "buyer" || hashPage === "admin") && !savedUser) return;
      if (hashPage === "details" && !localStorage.getItem("ogs_active_product"))
        return;
      setViewMode(hashPage);
    }
  }, []);
  useEffect(() => {
    if (activeProduct)
      localStorage.setItem("ogs_active_product", JSON.stringify(activeProduct));
  }, [activeProduct]);

  useEffect(() => {
    localStorage.setItem("ogs_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("ogs_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((i) => i.title === item.title);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          qty: (updated[existingIndex].qty || 1) + 1,
        };
        return updated;
      }
      return [...prev, { ...item, qty: 1 }];
    });
    notify(`"${item.title.slice(0, 22)}..." added to cart!`, "success");
  };

  const updateCartQty = (index, delta) => {
    setCart((prev) =>
      prev
        .map((item, i) =>
          i === index ? { ...item, qty: (item.qty || 1) + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  useEffect(() => {
    api
      .getProducts()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setProducts(data);
      })
      .catch(() => {});

    api
      .getStoreSettings()
      .then((data) => {
        if (data && data.key)
          setStoreSettings((prev) => ({ ...prev, ...data }));
      })
      .catch(() => {});
  }, []);

  // ডাইরেক্ট প্রোডাক্ট লিংক (?product=ID) দিয়ে কেউ ঢুকলে সরাসরি ওই প্রোডাক্ট খুলবে
  useEffect(() => {
    const prodId = new URLSearchParams(window.location.search).get("product");
    if (prodId && products.length > 0) {
      const found = products.find((p) => (p._id || p.id) === prodId);
      if (found) {
        setActiveProduct(found);
        setViewMode("details");
      }
    }
  }, [products]);

  useEffect(() => {
    if (!user) return;
    const fetchOrders =
      user.role === "admin"
        ? api.getAdminOrders()
        : api.getBuyerOrders(user.email);
    fetchOrders
      .then((data) => Array.isArray(data) && setOrders(data))
      .catch(() => {});
  }, [user]);

  const navigateTo = (mode) => {
    setViewMode(mode);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addProduct = async (newProd) => {
    const saved = await api.addProduct(newProd);
    setProducts([saved._id ? saved : newProd, ...products]);
    notify("Service published to storefront!", "success");
  };

  const updateProduct = async (id, updatedData) => {
    const saved = await api.updateProduct(id, updatedData);
    setProducts(
      products.map((p) =>
        (p._id || p.id) === id
          ? saved._id
            ? saved
            : { ...p, ...updatedData }
          : p,
      ),
    );
    notify("Service updated successfully!", "success");
  };

  const deleteProduct = async (id) => {
    await api.deleteProduct(id);
    setProducts(products.filter((p) => (p._id || p.id) !== id));
    notify("Service deleted.", "warning");
  };

  const deliverOrder = async (orderId, credentials) => {
    const updated = await api.deliverOrder(orderId, credentials);
    setOrders(
      orders.map((o) =>
        o.orderId === orderId
          ? updated.orderId
            ? updated
            : { ...o, status: "Delivered", credentials }
          : o,
      ),
    );
    notify(`Credentials dispatched for ${orderId}!`, "success");
  };

  const loginUser = (loggedUser) => {
    setUser(loggedUser);
    // ১. অ্যাডমিন লগইন করলে প্রথমে হোমপেজে ('store') নিয়ে যাবে
    if (loggedUser.role === "admin") {
      setViewMode("store");
      return;
    }
    // ২. বায়ার যদি নির্দিষ্ট কোনো পেজ (যেমন: details, guides, contact, track) থেকে লগইন করেন, তবে ওই পেজেই রাখবে
    const stayPages = [
      "details",
      "guides",
      "contact",
      "about",
      "track",
      "terms",
      "privacy",
      "refund",
    ];
    if (stayPages.includes(viewMode)) {
      return;
    }
    // ৩. হোমপেজ থেকে সরাসরি Sign In করলে বায়ার ড্যাশবোর্ডে নিয়ে যাবে
    setViewMode("buyer");
  };

  const logoutUser = () => {
    localStorage.removeItem("ogs_user");
    localStorage.removeItem("ogs_token");
    localStorage.setItem("ogs_view_mode", "store");
    setUser(null);
    setOrders([]);
    setViewMode("store");
  };

  const normalizedProducts = products.map((p) => ({ ...p, id: p._id || p.id }));

  return {
    products: normalizedProducts,
    orders,
    setOrders,
    selectedCategory,
    setSelectedCategory,
    activeProduct,
    setActiveProduct,
    checkoutProduct,
    setCheckoutProduct,
    authOpen,
    setAuthOpen,
    viewMode,
    setViewMode,
    navigateTo,
    user,
    addProduct,
    updateProduct,
    deleteProduct,
    deliverOrder,
    loginUser,
    logoutUser,
    cart,
    setCart,
    cartOpen,
    setCartOpen,
    addToCart,
    updateCartQty,
    removeFromCart,
    wishlist,
    toggleWishlist,
    storeSettings,
    setStoreSettings,
    notice,
    setNotice,
    notify,
    currency,
    setCurrency,
    formatPrice,
    currencies: CURRENCY_CONFIG,
  };
}
