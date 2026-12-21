import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema(
  {
    email: { type: String, default: '' }, // খালি থাকলে এটি অ্যাডমিনের তৈরি পাবলিক অফার কুপন
    code: { type: String, required: true, unique: true },
    discountPercent: { type: Number, default: 10 },
    isAdminOffer: { type: Boolean, default: false },
    maxUses: { type: Number, default: 1 },
    usedCount: { type: Number, default: 0 },
    isUsed: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Coupon', couponSchema);
