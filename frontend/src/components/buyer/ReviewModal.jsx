import React, { useState } from 'react';
import { api } from '../../api';
import { useStore } from '../../context/StoreContext';

// সাধারণ alert() ছাড়া প্রফেশনাল নোটিফিকেশনসহ ভেরিফাইড রিভিউ মোডাল
export default function ReviewModal({ order, buyerName, onClose, onReviewSuccess }) {
  const { notify } = useStore();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  if (!order) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setLoading(true);
    try {
      const res = await api.submitReview({
        orderId: order.orderId,
        productTitle: order.productTitle,
        buyerName: buyerName || 'Verified Buyer',
        rating,
        comment: comment.trim()
      });
      if (res._id) {
        notify('Thank you! Your verified review is now live.', 'success');
        onReviewSuccess && onReviewSuccess();
        onClose();
      } else {
        notify(res.message || 'You have already reviewed this order.', 'warning');
      }
    } catch {
      notify('Failed to submit review. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-fade-up">
        <div className="bg-darazBlue text-white px-5 py-4 flex justify-between items-center">
          <div>
            <span className="text-[10px] text-orange-400 font-bold uppercase">Order {order.orderId}</span>
            <h3 className="text-base font-extrabold">Rate Your Experience</h3>
          </div>
          <button onClick={onClose} className="bg-white/10 hover:bg-white/20 w-7 h-7 rounded-full font-bold cursor-pointer">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div>
            <label className="block font-bold text-gray-700 mb-1.5">Select Star Rating *</label>
            <div className="flex gap-2 text-2xl">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`cursor-pointer transition-transform hover:scale-110 ${star <= rating ? 'text-amber-400' : 'text-gray-300'}`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">Write Your Honest Review *</label>
            <textarea
              rows="3"
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="How fast was the delivery? Did the account work smoothly?"
              className="w-full border border-gray-300 rounded-lg p-3"
            ></textarea>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-2.5 rounded-lg cursor-pointer">
            {loading ? 'Submitting...' : 'Submit Verified Review ★'}
          </button>
        </form>
      </div>
    </div>
  );
}
