import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true },
    email: { type: String, default: '' },
    assignedEmail: { type: String, default: '' },
    discountPercent: { type: Number, default: 10 },
    maxUses: { type: Number, default: 1 },
    usedCount: { type: Number, default: 0 },
    isUsed: { type: Boolean, default: false }
  },
  { timestamps: true, strict: false }
);

export default mongoose.model('Coupon', couponSchema);
