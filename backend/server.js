import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import { applySecurityShield, corsOptions } from './middleware/securityShield.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import couponRoutes from './routes/couponRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import settingRoutes from './routes/settingRoutes.js';
import customRequestRoutes from './routes/customRequestRoutes.js';

dotenv.config();
const app = express();

// প্রোডাকশন রিভার্স প্রক্সি (Render / Cloudflare) আইপি ট্রাস্ট
app.set('trust proxy', 1);

// Strict CORS ও Payload Size Limit (বড় JSON বট অ্যাটাক প্রতিরোধ)
app.use(cors(corsOptions));
app.use(express.json({ limit: '50kb' }));
app.use(express.urlencoded({ extended: true, limit: '50kb' }));

// সাইবার সিকিউরিটি শিল্ড (Helmet, Rate Limiter, NoSQL Sanitize, HPP)
applySecurityShield(app);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/settings', settingRoutes);
app.use('/api/custom-requests', customRequestRoutes);

// Health Check Route
app.get('/', (req, res) => {
  res.send('OurGlobalShop Secured MERN API is running smoothly...');
});

// Connect to MongoDB & Start Server
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Connected for OurGlobalShop');
    app.listen(PORT, () => console.log(`🚀 Secured Server running on port ${PORT}`));
  })
  .catch((err) => console.error('❌ MongoDB Connection Error:', err.message));
