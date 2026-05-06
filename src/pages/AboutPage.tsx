import React from 'react';
import About from '../components/About';
import { Star, Shield, Watch } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-24 min-h-screen">
      <div className="bg-slate-900 py-16 text-center shadow-inner">
        <h1 className="text-4xl md:text-5xl font-black text-white mb-4">About Us</h1>
        <p className="text-slate-300 max-w-2xl mx-auto">Discover the story behind EXPLORE MENU and our passion for fine fragrances.</p>
      </div>
      <About />
      
      {/* Additional About Info */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-blue-900 mb-4">Our Core Values</h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full mb-8"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
               <Shield className="w-12 h-12 text-blue-900 mx-auto mb-4" />
               <h3 className="text-xl font-bold text-slate-800 mb-2">Uncompromised Quality</h3>
               <p className="text-slate-600">We source only the highest grade of oils and ingredients to ensure that every bottle meets world-class standards.</p>
             </div>
             <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center border-b-4 border-orange-500">
               <Watch className="w-12 h-12 text-orange-500 mx-auto mb-4" />
               <h3 className="text-xl font-bold text-slate-800 mb-2">Long-Lasting Impressions</h3>
               <p className="text-slate-600">Formulated for endurance, our perfumes are designed to stay with you from morning meetings to late-night dinners.</p>
             </div>
             <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
               <Star className="w-12 h-12 text-blue-900 mx-auto mb-4" />
               <h3 className="text-xl font-bold text-slate-800 mb-2">Customer First</h3>
               <p className="text-slate-600">Your satisfaction is our priority. We are dedicated to delivering not just a product, but a premium experience.</p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
