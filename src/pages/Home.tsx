import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Products from '../components/Products';

export default function Home() {
  return (
    <>
      <Hero />
      <Products limit={4} />
      <div className="text-center pb-24 bg-slate-50">
        <Link to="/products" className="inline-block px-8 py-4 bg-blue-900 hover:bg-blue-800 text-white rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
          View Full Collection
        </Link>
      </div>
    </>
  );
}
