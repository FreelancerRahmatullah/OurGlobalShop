import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    hasPassword: { type: Boolean, default: true }, // Google দিয়ে খুললে শুরুতে false থাকবে
    role: { type: String, enum: ['buyer', 'admin'], default: 'buyer' },
    avatar: { type: String, default: '' },
    country: { type: String, default: 'United States' },
    contactHandle: { type: String, default: '' },
    preferredPayment: { type: String, default: 'Paddle Global Checkout' },
    cryptoWallet: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
