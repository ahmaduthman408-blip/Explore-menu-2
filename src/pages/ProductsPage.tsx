import React from 'react';
import Products from '../components/Products';

export default function ProductsPage() {
  return (
    <div className="pt-24 min-h-screen">
      <div className="bg-slate-900 py-16 text-center shadow-inner">
        <h1 className="text-4xl md:text-5xl font-black text-white mb-4">All Fragrances</h1>
        <p className="text-slate-300 max-w-2xl mx-auto">Explore our complete collection of premium, long-lasting perfumes.</p>
      </div>
      <Products />
    </div>
  );
}
