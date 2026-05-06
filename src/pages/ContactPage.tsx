import React from 'react';
import { useLocation } from 'react-router-dom';
import Contact from '../components/Contact';
import { Mail, Clock, HelpCircle } from 'lucide-react';

export default function ContactPage() {
  const location = useLocation();
  const isSuccess = new URLSearchParams(location.search).get('success') === 'true';

  return (
    <div className="pt-24 min-h-screen">
      <div className="bg-slate-900 py-16 text-center shadow-inner">
        <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Contact Us</h1>
        <p className="text-slate-300 max-w-2xl mx-auto">We'd love to hear from you. Get in touch with our customer service team.</p>
      </div>

      {isSuccess && (
        <div className="bg-green-50 text-green-700 py-4 px-6 text-center shadow-sm text-lg font-medium">
          🌟 Thank you! Your message has been sent successfully. We will reply to your email shortly.
        </div>
      )}

      {/* Additional Help Info */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-center">
             <div className="p-6">
                <Clock className="w-10 h-10 text-orange-500 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-800 mb-2">Business Hours</h3>
                <p className="text-slate-600">Monday - Saturday<br/>9:00 AM - 6:00 PM</p>
             </div>
             <div className="p-6">
                <HelpCircle className="w-10 h-10 text-blue-900 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-800 mb-2">FAQs</h3>
                <p className="text-slate-600">Have questions about shipping or returns? Check our <span className="text-blue-600 cursor-pointer hover:underline">Help Center</span>.</p>
             </div>
             <div className="p-6">
                <Mail className="w-10 h-10 text-orange-500 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-800 mb-2">Email Support</h3>
                <p className="text-slate-600">uthmanahmad378@gmail.com<br/>Expect a reply within 24hrs.</p>
             </div>
           </div>
        </div>
      </section>

      {/* The main contact form section */}
      <Contact />
    </div>
  );
}
