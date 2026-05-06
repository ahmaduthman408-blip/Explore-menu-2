import React from 'react';
import { motion } from 'motion/react';
import { Droplet, Star, Award } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

export default function About() {
  const { settings } = useSettings();
  
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-50 rounded-full blur-3xl -mr-32 -mt-32 z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 block lg:flex items-center gap-16">
        <div className="lg:w-1/2 mb-12 lg:mb-0 relative">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1615529182904-14819c35db37?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Perfume collection" 
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <div className="flex items-center space-x-2 text-orange-400 mb-2">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="font-medium text-lg leading-tight">"The most captivating scents I've ever owned. Truly premium."</p>
            </div>
          </div>
          
          {/* Badge */}
          <div className="absolute -bottom-6 -right-6 bg-blue-900 text-orange-400 p-6 rounded-full shadow-xl flex items-center justify-center border-4 border-white">
            <div className="text-center">
              <div className="font-black text-3xl">100%</div>
              <div className="text-xs font-bold tracking-widest uppercase">Authentic</div>
            </div>
          </div>
        </div>
        
        <div className="lg:w-1/2">
          <h2 className="text-base text-orange-500 font-bold tracking-widest uppercase mb-2">The Brand Story</h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold text-blue-900 mb-6 leading-tight">
            Crafting Your <br/> Signature Presence
          </h3>
          <div className="w-20 h-1 bg-orange-500 rounded-full mb-8"></div>
          
          <p className="text-lg text-slate-600 mb-8 leading-relaxed whitespace-pre-wrap">
            {settings.aboutStory}
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-blue-50 p-3 rounded-xl text-blue-900 mr-4">
                <Droplet className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-slate-800 mb-1">Long Lasting</h4>
                <p className="text-slate-500 text-sm">Formulated for 24+ hours of active scent projection.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-orange-50 p-3 rounded-xl text-orange-500 mr-4">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-slate-800 mb-1">Premium Oils</h4>
                <p className="text-slate-500 text-sm">Sourced from the finest aromatic gardens globally.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
