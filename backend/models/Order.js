import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    productTitle: { type: String, required: true },
    amount: { type: Number, required: true },
    couponCode: { type: String, default: '' },
    country: { type: String, required: true },
    buyerEmail: { type: String, required: true },
    contactHandle: { type: String, required: true },
    paymentMethod: { type: String, required: true },
    paymentStatus: { type: String, default: 'Pending' },
    status: { type: String, default: 'Pending Verification' },
    credentials: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
