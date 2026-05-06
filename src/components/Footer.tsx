import React from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';

export default function Footer() {
  const { settings } = useSettings();
  
  return (
    <footer className="bg-black py-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-white/10 pb-8 mb-8">
          <Link to="/" className="flex items-center text-2xl font-black tracking-tighter text-white">
            {settings.logo ? (
              <img src={settings.logo} alt={settings.websiteName} className="h-8 max-w-[150px] object-contain mr-2" />
            ) : (
              // Default if no logo
              <span>{settings.websiteName || 'EXPLORE MENU'}</span>
            )}
          </Link>
          <div className="flex space-x-6 text-sm font-medium">
            <Link to="/" className="hover:text-orange-400 transition-colors">Home</Link>
            <Link to="/products" className="hover:text-orange-400 transition-colors">Products</Link>
            <Link to="/about" className="hover:text-orange-400 transition-colors">About</Link>
            <Link to="/contact" className="hover:text-orange-400 transition-colors">Contact</Link>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} {settings.websiteName || 'EXPLORE MENU'}. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-white cursor-pointer transition-colors">Refund Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
