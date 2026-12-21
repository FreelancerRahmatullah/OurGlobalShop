import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import HomePage from '../../pages/HomePage';
import ProductDetailsPage from '../../pages/ProductDetailsPage';
import BuyerDashboardPage from '../../pages/BuyerDashboardPage';
import AdminDashboardPage from '../../pages/AdminDashboardPage';
import AboutPage from '../../pages/AboutPage';
import ContactPage from '../../pages/ContactPage';
import LegalPolicyPage from '../../pages/LegalPolicyPage';
import TrackOrderPage from '../../pages/TrackOrderPage';
import CheckoutModal from '../checkout/CheckoutModal';
import CartDrawer from '../checkout/CartDrawer';
import AuthModal from '../AuthModal';
import NotificationBanner from '../common/NotificationBanner';
import SocialProofPopup from '../common/SocialProofPopup';
import { useStore } from '../../context/StoreContext';
import { scrollToSection } from '../../utils/scrollToSection';

// পুরো অ্যাপের মেইন লেআউট (প্রফেশনাল নোটিফিকেশন ব্যানার ও সিকিউর অ্যাক্সেস কন্ট্রোলসহ)
export default function MainLayout() {
  const store = useStore();
  const legalPages = ['privacy', 'terms', 'refund'];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        user={store.user}
        activePage={store.viewMode}
        selectedCategory={store.selectedCategory}
        onSelectCategory={(cat) => store.setSelectedCategory(cat)}
        cartCount={store.cart.reduce((sum, item) => sum + (item.qty || 1), 0)}
        onOpenCart={() => store.setCartOpen(true)}
        onNavigate={store.navigateTo}
        onOpenAuth={() => store.setAuthOpen(true)}
        onSearch={(q) => {
          store.setViewMode('store');
          store.setSelectedCategory(q.trim() || 'All');
        }}
      />

      <main>
        {store.viewMode === 'store' && <HomePage />}

        {store.viewMode === 'details' && store.activeProduct && (
          <ProductDetailsPage
            product={store.activeProduct}
            relatedProducts={store.products.filter((p) => p.id !== store.activeProduct.id)}
            onBack={() => store.navigateTo('store')}
            onAddToCart={(prod) => {
              if (!store.user) {
                store.notify('Please Sign In or Create an Account to add items to cart.', 'warning');
                return store.setAuthOpen(true);
              }
              if (store.user.role === 'admin') {
                return store.notify('Admin accounts cannot place orders.', 'error');
              }
              store.addToCart(prod);
            }}
            onProceedCheckout={(prod) => {
              if (!store.user) {
                store.notify('Please Sign In or Create an Account to place an order.', 'warning');
                return store.setAuthOpen(true);
              }
              if (store.user.role === 'admin') {
                return store.notify('Admin accounts cannot place orders.', 'error');
              }
              store.setCheckoutProduct(prod);
            }}
            onSelectRelated={(rel) => {
              store.setActiveProduct(rel);
              window.scrollTo(0, 0);
            }}
          />
        )}

        {store.viewMode === 'buyer' && store.user && (
          <BuyerDashboardPage
            user={store.user}
            orders={store.orders}
            onUserUpdated={(updatedUser) => store.loginUser(updatedUser)}
            onBackToStore={() => store.navigateTo('store')}
            onLogout={store.logoutUser}
          />
        )}

        {store.viewMode === 'admin' && store.user?.role === 'admin' && (
          <AdminDashboardPage
            user={store.user}
            onUserUpdated={(updatedUser) => store.loginUser(updatedUser)}
            storeSettings={store.storeSettings}
            onSettingsSaved={store.setStoreSettings}
            products={store.products}
            orders={store.orders}
            onAddProduct={store.addProduct}
            onUpdateProduct={store.updateProduct}
            onDeleteProduct={store.deleteProduct}
            onDeliverOrder={store.deliverOrder}
            onExitAdmin={() => store.navigateTo('store')}
            onLogout={store.logoutUser}
          />
        )}

        {store.viewMode === 'about' && <AboutPage onBack={() => store.navigateTo('store')} />}
        {store.viewMode === 'contact' && <ContactPage onBack={() => store.navigateTo('store')} />}
        {store.viewMode === 'track' && <TrackOrderPage onBack={() => store.navigateTo('store')} />}

        {legalPages.includes(store.viewMode) && (
          <LegalPolicyPage pageType={store.viewMode} onBack={() => store.navigateTo('store')} />
        )}
      </main>

      <Footer
        user={store.user}
        onNavigate={store.navigateTo}
        onSelectCategory={(cat) => {
          store.setSelectedCategory(cat);
          store.setViewMode('store');
          scrollToSection('catalog');
        }}
      />

      {/* গ্লোবাল প্রফেশনাল নোটিফিকেশন ব্যানার ও লাইভ সোশ্যাল প্রুফ */}
      <NotificationBanner notice={store.notice} onClose={() => store.setNotice(null)} />
      <SocialProofPopup isAdminView={store.viewMode === 'admin'} />

      <CartDrawer
        isOpen={store.cartOpen}
        cartItems={store.cart}
        onClose={() => store.setCartOpen(false)}
        onUpdateQty={store.updateCartQty}
        onRemoveItem={store.removeFromCart}
        onCheckoutCart={(bundleProd) => {
          if (!store.user) {
            store.notify('Please Sign In or Create an Account to complete checkout.', 'warning');
            return store.setAuthOpen(true);
          }
          if (store.user.role === 'admin') {
            return store.notify('Admin accounts cannot place orders.', 'error');
          }
          store.setCheckoutProduct(bundleProd);
        }}
      />

      <CheckoutModal
        product={store.checkoutProduct}
        onClose={() => store.setCheckoutProduct(null)}
        onOrderCreated={(newOrd) => {
          store.setOrders([newOrd, ...store.orders]);
          store.setCart([]);
        }}
      />

      <AuthModal
        isOpen={store.authOpen}
        onClose={() => store.setAuthOpen(false)}
        onLoginSuccess={store.loginUser}
      />
    </div>
  );
}
