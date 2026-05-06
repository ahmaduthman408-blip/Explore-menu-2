import React, { useState } from 'react';
import { ShoppingCart, PlayCircle, XCircle } from 'lucide-react';
import { Product, useCart } from '../context/CartContext';
import Countdown from './Countdown';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, setIsCheckoutOpen } = useCart();
  const [showVideo, setShowVideo] = useState(false);

  const handleBuyNow = () => {
    addToCart(product);
    setIsCheckoutOpen(true);
  };

  // Extract embed URL for YouTube
  const getEmbedUrl = (url: string) => {
    if (!url) return '';
    try {
      if (url.includes('youtube.com/watch')) {
        const urlParams = new URL(url).searchParams;
        return `https://www.youtube.com/embed/${urlParams.get('v')}`;
      }
      if (url.includes('youtu.be/')) {
        return `https://www.youtube.com/embed/${url.split('youtu.be/')[1]}`;
      }
      // For others, just return the url and hope an iframe can render it, or just use as is.
      return url;
    } catch {
      return url;
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden group hover:shadow-xl transition-all duration-300 flex flex-col h-full relative">
      {/* Urgency Badge */}
      {product.timerMinutes && (
        <div className="absolute top-4 left-4 z-10 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center space-x-1 animate-pulse">
          <span>🔥</span>
          <span>Limited Offer</span>
        </div>
      )}
      
      {/* Image / Video Container */}
      <div className="relative h-64 overflow-hidden bg-slate-50 flex items-center justify-center p-6 group">
        {showVideo && product.video_link ? (
          <div className="absolute inset-0 z-20 bg-black flex items-center justify-center">
            {product.video_link.startsWith('data:video') ? (
              <video 
                src={product.video_link} 
                className="w-full h-full object-contain"
                controls
                autoPlay
              ></video>
            ) : (
              <iframe 
                src={getEmbedUrl(product.video_link)} 
                className="w-full h-full"
                allowFullScreen 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              ></iframe>
            )}
            <button 
              onClick={() => setShowVideo(false)}
              className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1 hover:bg-black z-30"
            >
              <XCircle className="w-6 h-6" />
            </button>
          </div>
        ) : (
          <>
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500 ease-out"
            />
            {product.video_link && (
               <button 
                 onClick={() => setShowVideo(true)}
                 className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"
               >
                 <div className="bg-white/90 text-slate-800 px-4 py-2 rounded-full font-bold flex items-center shadow-lg transform hover:scale-105 transition-transform">
                   <PlayCircle className="w-5 h-5 mr-2 text-orange-500" /> Watch Video
                 </div>
               </button>
            )}
          </>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-2">
          <h3 className="text-xl font-bold text-slate-800 line-clamp-1">{product.name}</h3>
          <p className="text-slate-500 text-sm mt-1 line-clamp-2">{product.description}</p>
        </div>

        <div className="mt-auto pt-4 space-y-4">
          <div className="flex items-end justify-between">
            <div className="text-2xl font-black text-blue-900">
              ₦{product.price.toLocaleString()}
            </div>
            {product.timerMinutes && (
              <div className="text-xs text-red-500 font-medium">Only few left</div>
            )}
          </div>

          {product.timerMinutes && (
            <Countdown initialMinutes={product.timerMinutes} />
          )}

          <div className="grid grid-cols-2 gap-2 mt-4">
            <button 
              onClick={() => addToCart(product)}
              className="flex items-center justify-center space-x-1 bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-xl font-semibold transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Cart</span>
            </button>
            <button 
              onClick={handleBuyNow}
              className="bg-blue-900 hover:bg-blue-800 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProductCard;
