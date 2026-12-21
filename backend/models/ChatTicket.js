import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  sender: { type: String, enum: ['customer', 'admin'], required: true },
  text: { type: String, default: '' },
  fileUrl: { type: String, default: '' }, // স্ক্রিনশট বা ফাইলের Cloudinary লিংক
  time: { type: Date, default: Date.now }
});

const chatTicketSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true, unique: true },
    customerName: { type: String, default: 'Guest Buyer' },
    customerEmail: { type: String, default: 'Guest Buyer' },
    orderId: { type: String, default: '' },
    status: { type: String, enum: ['Open', 'Resolved'], default: 'Open' },
    messages: [messageSchema],
    expiresAt: { type: Date, default: null, index: { expireAfterSeconds: 0 } }
  },
  { timestamps: true }
);

export default mongoose.model('ChatTicket', chatTicketSchema);
