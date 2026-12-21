import { useState, useEffect } from 'react';
import { initialProducts } from '../data/initialProducts';
import { api } from '../api';

// পুরো অ্যাপের সব ডাটা, কার্ট, উইশলিস্ট, সেটিংস এবং প্রফেশনাল নোটিফিকেশন হুক
export function useStoreManager() {
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [checkoutProduct, setCheckoutProduct] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);

  // প্রফেশনাল নোটিফিকেশন ব্যানার স্টেট
  const [notice, setNotice] = useState(null);
  const notify = (text, type = 'success') => {
    setNotice({ text, type });
    setTimeout(() => setNotice(null), 3200);
  };

  // ডায়নামিক স্টোর সেটিংস (WhatsApp, Telegram, Support Email, USDT Wallet)
  const [storeSettings, setStoreSettings] = useState({
    whatsappNumber: '8801774060159',
    telegramUsername: 'rahmat597306',
    supportEmail: 'support@ourglobalservice.com',
    usdtWallet: import.meta.env.VITE_USDT_WALLET || '',
    announcementText: 'Instant Credential Delivery • 24/7 Support'
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ogs_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [viewMode, setViewMode] = useState(() => {
    const savedUser = JSON.parse(localStorage.getItem('ogs_user') || 'null');
    const savedView = localStorage.getItem('ogs_view_mode') || 'store';
    if ((savedView === 'admin' || savedView === 'buyer') && !savedUser) return 'store';
    return savedView;
  });

  const [activeProduct, setActiveProduct] = useState(() => {
    const savedProd = localStorage.getItem('ogs_active_product');
    return savedProd ? JSON.parse(savedProd) : null;
  });

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('ogs_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [cartOpen, setCartOpen] = useState(false);

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('ogs_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('ogs_view_mode', viewMode);
  }, [viewMode]);

  useEffect(() => {
    if (activeProduct) localStorage.setItem('ogs_active_product', JSON.stringify(activeProduct));
  }, [activeProduct]);

  useEffect(() => {
    localStorage.setItem('ogs_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('ogs_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((i) => i.title === item.title);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], qty: (updated[existingIndex].qty || 1) + 1 };
        return updated;
      }
      return [...prev, { ...item, qty: 1 }];
    });
    notify(`"${item.title.slice(0, 22)}..." added to cart!`, 'success');
  };

  const updateCartQty = (index, delta) => {
    setCart((prev) =>
      prev
        .map((item, i) => (i === index ? { ...item, qty: (item.qty || 1) + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  useEffect(() => {
    api.getProducts()
      .then((data) => { if (Array.isArray(data) && data.length > 0) setProducts(data); })
      .catch(() => {});

    api.getStoreSettings()
      .then((data) => { if (data && data.key) setStoreSettings((prev) => ({ ...prev, ...data })); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!user) return;
    const fetchOrders = user.role === 'admin' ? api.getAdminOrders() : api.getBuyerOrders(user.email);
    fetchOrders.then((data) => Array.isArray(data) && setOrders(data)).catch(() => {});
  }, [user]);

  const navigateTo = (mode) => {
    setViewMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addProduct = async (newProd) => {
    const saved = await api.addProduct(newProd);
    setProducts([saved._id ? saved : newProd, ...products]);
    notify('Service published to storefront!', 'success');
  };

  const updateProduct = async (id, updatedData) => {
    const saved = await api.updateProduct(id, updatedData);
    setProducts(products.map((p) => ((p._id || p.id) === id ? (saved._id ? saved : { ...p, ...updatedData }) : p)));
    notify('Service updated successfully!', 'success');
  };

  const deleteProduct = async (id) => {
    await api.deleteProduct(id);
    setProducts(products.filter((p) => (p._id || p.id) !== id));
    notify('Service deleted.', 'warning');
  };

  const deliverOrder = async (orderId, credentials) => {
    const updated = await api.deliverOrder(orderId, credentials);
    setOrders(orders.map((o) => (o.orderId === orderId ? (updated.orderId ? updated : { ...o, status: 'Delivered', credentials }) : o)));
    notify(`Credentials dispatched for ${orderId}!`, 'success');
  };

  const loginUser = (loggedUser) => {
    setUser(loggedUser);
    setViewMode(loggedUser.role === 'admin' ? 'admin' : 'buyer');
  };

  const logoutUser = () => {
    localStorage.removeItem('ogs_user');
    localStorage.removeItem('ogs_token');
    localStorage.setItem('ogs_view_mode', 'store');
    setUser(null);
    setOrders([]);
    setViewMode('store');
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
    notify
  };
}
