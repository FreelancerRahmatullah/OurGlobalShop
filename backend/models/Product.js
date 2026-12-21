import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    badgeText: { type: String, required: true },
    badgeColor: { type: String, default: 'bg-darazBlue' },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    oldPrice: { type: Number, required: true },
    description: { type: String, default: 'Fully KYC & phone verified account ready for instant global use.' },
    delivery: { type: String, default: 'Instant Email & Dashboard Delivery' },
    warranty: { type: String, default: '14-Day Replacement Guarantee' },
    tiers: { type: [String], default: ['USA Verified', 'UK / EU Verified', 'Aged Business'] },
    images: { type: [String], default: [] },
    rating: { type: Number, default: 5.0 },
    reviews: { type: Number, default: 1 },
    // অটো-ডেলিভারি ভল্ট ও লাইভ স্টক ফিল্ড
    stock: { type: Number, default: 10 },
    autoStockPool: { type: [String], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
