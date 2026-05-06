import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate sending
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Get In Touch</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Have a question about our fragrances or need help with your order? We're here to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Info */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-white/10 p-4 rounded-full text-orange-400 mr-4 group hover:bg-orange-500 hover:text-white transition-colors cursor-default">
                <Phone className="w-6 h-6" />
              </div>
              <div className="pt-2">
                <h4 className="text-lg font-semibold mb-1">Phone / WhatsApp</h4>
                <a href="https://wa.me/2349135670770" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-orange-400 transition-colors block text-lg font-medium">09135670770</a>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-white/10 p-4 rounded-full text-orange-400 mr-4 group hover:bg-orange-500 hover:text-white transition-colors cursor-default">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="pt-2">
                <h4 className="text-lg font-semibold mb-1">We Deliver Nationwide</h4>
                <p className="text-slate-400">Fast and secure shipping across Nigeria via trusted delivery partners. Track your order directly.</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl text-slate-800">
            <h3 className="text-2xl font-bold mb-6 text-blue-900">Send us a message</h3>

            <form action="https://formsubmit.co/uthmanahmad378@gmail.com" method="POST" className="space-y-4">
              {/* FormSubmit Configuration */}
              <input type="hidden" name="_subject" value="New Contact Form Submission - EXPLORE MENU" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_next" value={window.location.origin + "/contact?success=true"} />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">First Name</label>
                  <input type="text" name="First Name" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-slate-50 focus:bg-white" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Last Name</label>
                  <input type="text" name="Last Name" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-slate-50 focus:bg-white" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
                <input type="email" name="Email" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-slate-50 focus:bg-white" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Message</label>
                <textarea name="Message" required rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-slate-50 focus:bg-white resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <button 
                type="submit" 
                 className="w-full bg-blue-900 hover:bg-blue-800 text-white py-4 rounded-xl font-bold shadow-lg transform hover:scale-[1.02] transition-all flex justify-center items-center group"
              >
                Send Message
                <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
