import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Truck, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-slate-900 pt-10">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1594035910387-fea47794261f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-slate-900/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center mt-12">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6"
        >
          Discover Luxury Fragrances <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-200">
            That Define You
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl text-slate-300 max-w-3xl mb-10 font-light"
        >
          Affordable, long-lasting perfumes for every personality. Elevate your presence with every spray.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Link 
            to="/products"
            className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 hover:shadow-[0_0_20px_rgba(249,115,22,0.5)] flex items-center justify-center shadow-lg"
          >
            Shop Now
          </Link>
          <Link 
            to="/about"
            className="px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center"
          >
            Explore Collection
          </Link>
        </motion.div>

        {/* ... trust badges ... */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-4xl"
        >
          <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors cursor-default">
            <Truck className="w-8 h-8 text-orange-400 mb-2" />
            <h3 className="text-white font-semibold text-base">Fast Delivery</h3>
          </div>
          <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors cursor-default">
            <ShieldCheck className="w-8 h-8 text-orange-400 mb-2" />
            <h3 className="text-white font-semibold text-base">Authentic Products</h3>
          </div>
          <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors cursor-default">
            <CreditCard className="w-8 h-8 text-orange-400 mb-2" />
            <h3 className="text-white font-semibold text-base">Secure Payment</h3>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
