import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, LogOut, Settings as SettingsIcon } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen, setIsAuthOpen } = useCart();
  const { user, signOut } = useAuth();
  const location = useLocation();
  const { settings } = useSettings();

  useEffect(() => {
    // Determine if we need a solid background
    // Always solid on pages other than Home, or if scrolled past 50px
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50 || location.pathname !== '/');
    };
    
    // Check initially
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const navLinkClass = `font-medium hover:text-orange-500 transition-colors ${isScrolled ? 'text-slate-800' : 'text-white'}`;
  const iconClass = `w-6 h-6 hover:scale-110 transition-transform ${isScrolled ? 'text-slate-800 group-hover:text-orange-500' : 'text-white group-hover:text-orange-400'}`;

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link 
            to="/"
            className={`flex items-center text-2xl font-black tracking-tighter ${
              isScrolled ? 'text-blue-900' : 'text-white'
            }`}
          >
            {settings.logo ? (
              <img src={settings.logo} alt={settings.websiteName} className="h-8 max-w-[150px] object-contain mr-2" />
            ) : (
              // Default if no logo
              <span>{settings.websiteName || 'EXPLORE MENU'}</span>
            )}
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={navLinkClass}>Home</Link>
            <Link to="/products" className={navLinkClass}>Products</Link>
            <Link to="/about" className={navLinkClass}>About</Link>
            <Link to="/contact" className={navLinkClass}>Contact</Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <div className="relative cursor-pointer group" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart className={iconClass} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </div>
            
            {user ? (
              <div className="hidden md:flex items-center space-x-4">
                <span className={`text-sm font-medium ${isScrolled ? 'text-slate-800' : 'text-white'}`}>
                  Hi, {user.user_metadata?.full_name?.split(' ')[0] || 'User'}
                </span>
                <button onClick={signOut} className={`hover:text-orange-500 transition-colors ${isScrolled ? 'text-slate-800' : 'text-white'}`}>
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsAuthOpen(true)}
                className={`hidden md:flex items-center space-x-1 font-medium hover:text-orange-500 transition-colors ${isScrolled ? 'text-slate-800' : 'text-white'}`}
              >
                <User className="w-5 h-5" />
                <span>Login</span>
              </button>
            )}

            {/* Admin link */}
            <Link to="/admin" title="Admin Dashboard">
              <SettingsIcon className={`w-6 h-6 hover:rotate-90 transition-transform ${isScrolled ? 'text-slate-800 hover:text-orange-500' : 'text-white/80 hover:text-white'}`} />
            </Link>

            {/* Mobile Menu Button */}
            <button 
              className={`md:hidden ${isScrolled ? 'text-slate-800' : 'text-white'}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-xl absolute top-full left-0 w-full py-4 px-4 flex flex-col space-y-4">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-left font-medium text-slate-800 hover:text-orange-500">Home</Link>
          <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="text-left font-medium text-slate-800 hover:text-orange-500">Products</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-left font-medium text-slate-800 hover:text-orange-500">About</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-left font-medium text-slate-800 hover:text-orange-500">Contact</Link>
          {user ? (
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <span className="text-sm font-medium text-slate-800">
                Hi, {user.user_metadata?.full_name || 'User'}
              </span>
              <button onClick={() => { signOut(); setMobileMenuOpen(false); }} className="flex items-center text-red-500 font-medium">
                <LogOut className="w-5 h-5 mr-1" /> Logout
              </button>
            </div>
          ) : (
             <button 
              onClick={() => { setIsAuthOpen(true); setMobileMenuOpen(false); }}
              className="flex items-center font-medium text-slate-800 hover:text-orange-500 pt-4 border-t border-gray-100"
            >
              <User className="w-5 h-5 mr-2" />
              Login / Register
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
