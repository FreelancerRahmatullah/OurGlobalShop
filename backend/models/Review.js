import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true }, // প্রতি অর্ডারে একবারই রিভিউ দেওয়া যাবে
    productTitle: { type: String, required: true },
    buyerName: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    comment: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model('Review', reviewSchema);
