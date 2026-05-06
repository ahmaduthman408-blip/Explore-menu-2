import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Auth from './components/Auth';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from './context/CartContext';
import { SettingsProvider } from './context/SettingsContext';

import Home from './pages/Home';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminLogin from './pages/admin/AdminLogin';
import Dashboard from './pages/admin/Dashboard';
import ProductsManager from './pages/admin/ProductsManager';
import OrdersManager from './pages/admin/OrdersManager';
import CustomersManager from './pages/admin/CustomersManager';
import SettingsManager from './pages/admin/SettingsManager';
import ReviewsManager from './pages/admin/ReviewsManager';
import AnalyticsManager from './pages/admin/AnalyticsManager';
import ProtectedRoute from './components/ProtectedRoute';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Floating buy now button for mobile
function MobileBuyNow() {
  const { cartCount, setIsCartOpen } = useCart();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled past hero
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          onClick={() => setIsCartOpen(true)}
          className="md:hidden fixed bottom-6 left-6 z-40 bg-blue-900 text-white p-4 rounded-full shadow-[0_4px_14px_0_rgba(30,58,138,0.39)] hover:scale-105 transition-transform flex items-center justify-center"
        >
          <ShoppingCart className="w-6 h-6" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse border-2 border-blue-900">
              {cartCount}
            </span>
          )}
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// Exit intent popup
function ExitIntentPopup() {
  const [showPopup, setShowPopup] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const { setIsCartOpen } = useCart();

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // If mouse leaves top of screen
      if (e.clientY <= 0 && !hasShown) {
        setShowPopup(true);
        setHasShown(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);

  return (
    <AnimatePresence>
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowPopup(false)} />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-3xl p-8 max-w-md w-full relative z-10 text-center shadow-2xl border-4 border-orange-500"
          >
            <button 
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-full p-2"
            >
              ×
            </button>
            <div className="text-4xl mb-4 animate-bounce">🎁</div>
            <h2 className="text-3xl font-black text-blue-900 mb-2">Wait! Don't leave yet</h2>
            <p className="text-lg text-slate-600 mb-6">
              Get an exclusive <span className="font-bold text-orange-500">10% OFF</span> your first order. Use code <strong className="bg-slate-100 px-2 py-1 rounded border border-slate-200">WELCOME10</strong> at checkout!
            </p>
            <button 
              onClick={() => {
                setShowPopup(false);
                window.location.href = '/products';
              }}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg transition-transform hover:scale-105"
            >
              Claim My Discount
            </button>
            <button 
              onClick={() => setShowPopup(false)}
              className="mt-4 text-sm text-slate-500 hover:text-slate-700 font-medium"
            >
              No thanks, I'll pay full price later
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<ProtectedRoute />}>
                <Route element={<AdminLayout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="products" element={<ProductsManager />} />
                  <Route path="orders" element={<OrdersManager />} />
                  <Route path="customers" element={<CustomersManager />} />
                  <Route path="settings" element={<SettingsManager />} />
                  <Route path="reviews" element={<ReviewsManager />} />
                  <Route path="analytics" element={<AnalyticsManager />} />
                </Route>
              </Route>

              {/* Public Routes */}
              <Route 
                path="*" 
                element={
                  <div className="relative font-sans bg-white min-h-screen flex flex-col">
                    <Navbar />
                    <main className="flex-grow">
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/products" element={<ProductsPage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                      </Routes>
                    </main>
                    <Footer />
                    <FloatingWhatsApp />
                    <Cart />
                    <Checkout />
                    <Auth />
                    <MobileBuyNow />
                    <ExitIntentPopup />
                  </div>
                } 
              />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </SettingsProvider>
  );
}
