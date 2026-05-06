import React, { useState, useEffect } from 'react';
import { X, Lock, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { fetchApi } from '../lib/api';

export default function Checkout() {
  const { cart, isCheckoutOpen, setIsCheckoutOpen, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // Load Paystack script
    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v1/inline.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  if (!isCheckoutOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const handler = (window as any).PaystackPop.setup({
      key: 'pk_live_e5b70f1b56437bb00b89ba158b1958a2d6176214',
      email: formData.email,
      amount: cartTotal * 100, // Amount in kobo
      currency: 'NGN',
      callback: async function(response: any) {
        setLoading(false);
        setSuccess(true);
        
        try {
          await fetchApi('/orders', {
            method: 'POST',
            body: JSON.stringify({
              customer_name: formData.fullName,
              amount: cartTotal,
              status: 'pending',
              email: formData.email,
              phone: formData.phone,
              items: cart
            })
          });
        } catch (e) {
          console.error("Failed to save order to admin dash", e);
        }

        // Generate product names for WhatsApp
        const productNames = cart.map(item => `${item.quantity}x ${item.name}`).join(', ');
        const waText = encodeURIComponent(`I just paid for ${productNames}. Reference: ${response.reference}`);
        
        // Redirect to WhatsApp
        setTimeout(() => {
          window.location.href = `https://wa.me/2349135670770?text=${waText}`;
          clearCart();
          setIsCheckoutOpen(false);
          setSuccess(false);
        }, 2000);
      },
      onClose: function() {
        setLoading(false);
        console.log('Payment cancelled.');
      }
    });

    handler.openIframe();
  };


  if (success) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full relative z-10 flex flex-col items-center text-center">
          <CheckCircle className="w-20 h-20 text-green-500 mb-4 animate-bounce" />
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Payment Successful!</h2>
          <p className="text-slate-500">Redirecting you to WhatsApp to complete your order details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setIsCheckoutOpen(false)} />
      
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden relative z-10 flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-2xl font-bold text-blue-900 flex items-center">
            <Lock className="w-5 h-5 mr-2 text-slate-400" />
            Secure Checkout
          </h2>
          <button onClick={() => setIsCheckoutOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors bg-slate-100 p-2 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 bg-slate-50">
          <form id="checkout-form" onSubmit={handlePayment} className="space-y-4">
             {/* Urgency Message */}
             <div className="bg-orange-100 border border-orange-200 text-orange-800 p-3 rounded-xl text-sm font-medium flex items-center mb-6">
                <span className="mr-2 text-lg">⚡</span>
                Complete payment within 5 minutes to secure this offer.
             </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
              <input 
                type="text" 
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                placeholder="John Doe"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
              <input 
                type="email" 
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Phone Number</label>
              <input 
                type="tel" 
                name="phone"
                required
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                placeholder="09012345678"
              />
            </div>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-200">
            <div className="flex justify-between items-center text-lg font-bold text-slate-800 mb-6">
              <span>Total to Pay:</span>
              <span className="text-blue-900 text-2xl">₦{cartTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="p-6 bg-white border-t border-gray-100">
           <button 
              type="submit"
              form="checkout-form"
              disabled={loading}
              className="w-full bg-blue-900 hover:bg-blue-800 disabled:bg-slate-400 text-white py-4 rounded-xl font-bold shadow-lg transform hover:scale-[1.02] transition-all flex justify-center items-center"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                `Pay ₦${cartTotal.toLocaleString()}`
              )}
            </button>
        </div>
      </div>
    </div>
  );
}
