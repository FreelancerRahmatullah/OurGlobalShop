import express from 'express';
import Coupon from '../models/Coupon.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// ১. বায়ারের নিজস্ব ইমেইলের জন্য ১০% ইউনিক কুপন তৈরি (শুধু ওই ইমেইলেই কাজ করবে)
router.post('/generate', async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    if (!email) return res.status(400).json({ message: 'Valid email is required' });

    const existing = await Coupon.findOne({ email, isAdminOffer: false });
    if (existing) {
      return res.json({
        code: existing.code,
        isUsed: existing.isUsed,
        message: existing.isUsed
          ? 'You have already used your first-order promo code.'
          : 'This 10% code is locked exclusively to your email!'
      });
    }

    const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
    const created = await Coupon.create({
      email,
      code: `OGS-${randomPart}`,
      discountPercent: 10,
      isAdminOffer: false
    });

    res.status(201).json({
      code: created.code,
      isUsed: false,
      message: 'Exclusive 10% OFF code generated (Valid only for your email)!'
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ২. চেকআউটে কুপন যাচাই (অন্যের ইমেইল-লকড কুপন ব্যবহার করতে দেবে না)
router.post('/validate', async (req, res) => {
  try {
    const code = req.body.code?.trim().toUpperCase();
    const buyerEmail = req.body.buyerEmail?.trim().toLowerCase();
    const coupon = await Coupon.findOne({ code });

    if (!coupon) return res.status(404).json({ message: 'Invalid coupon code!' });
    if (coupon.isUsed || coupon.usedCount >= coupon.maxUses) {
      return res.status(400).json({ message: 'This coupon has already been used or expired.' });
    }

    // যদি এটি ইমেইল-লকড কুপন হয়, তবে ক্রেতার ইমেইল মিলতে হবে
    if (!coupon.isAdminOffer && coupon.email && coupon.email !== buyerEmail) {
      return res.status(403).json({
        message: 'Security Alert: This coupon belongs to another email address!'
      });
    }

    res.json({ valid: true, discountPercent: coupon.discountPercent, code: coupon.code });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ৩. অ্যাডমিন প্যানেল থেকে সব কুপন দেখা, নতুন অফার কুপন তৈরি ও ডিলিট করা
router.get('/admin/all', protect, adminOnly, async (req, res) => {
  const list = await Coupon.find().sort({ createdAt: -1 });
  res.json(list);
});

router.post('/admin/create', protect, adminOnly, async (req, res) => {
  try {
    const code = req.body.code?.trim().toUpperCase();
    const discountPercent = Number(req.body.discountPercent) || 15;
    const maxUses = Number(req.body.maxUses) || 50;
    const created = await Coupon.create({ code, discountPercent, maxUses, isAdminOffer: true });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ message: 'Coupon code already exists or invalid data' });
  }
});

router.delete('/admin/:id', protect, adminOnly, async (req, res) => {
  await Coupon.findByIdAndDelete(req.params.id);
  res.json({ message: 'Coupon deleted' });
});

export default router;
