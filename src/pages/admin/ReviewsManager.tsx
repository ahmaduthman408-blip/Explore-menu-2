import React, { useState, useEffect } from 'react';
import { fetchApi } from '../../lib/api';
import { Trash2, Star } from 'lucide-react';

export default function ReviewsManager() {
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
       const data = await fetchApi('/reviews');
       setReviews(data);
    } catch(e) {
      console.error(e);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fetchApi(`/reviews/${id}`, { method: 'DELETE' });
      loadReviews();
    } catch (e) {
      console.error("Failed to delete review", e);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Reviews</h2>
        <p className="text-slate-500 mt-1">Manage customer feedback</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.length === 0 ? (
          <div className="col-span-full py-8 text-center text-slate-500 bg-white rounded-3xl border border-slate-100">
            No reviews found.
          </div>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 relative group">
              <button 
                onClick={() => handleDelete(review.id)}
                className="absolute top-4 right-4 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-2"
              >
                <Trash2 className="w-5 h-5" />
              </button>
              
              <div className="flex items-center space-x-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < review.rating ? 'fill-orange-400 text-orange-400' : 'fill-slate-100 text-slate-100'}`} 
                  />
                ))}
              </div>
              
              <h3 className="font-bold text-slate-800 mb-2">{review.title}</h3>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed line-clamp-4">
                "{review.comment}"
              </p>
              
              <div className="flex justify-between items-center text-xs text-slate-400 border-t border-slate-50 pt-4">
                <span className="font-medium text-slate-600">{review.author}</span>
                <span>{new Date(review.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
