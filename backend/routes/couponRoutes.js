import express from 'express';
import Coupon from '../models/Coupon.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import { isDisposableEmail } from '../utils/blockTempEmail.js';

const router = express.Router();

// POST /api/coupons/generate — ডিসপোজেবল ইমেইল ব্লক ও ওয়েলকাম কুপন জেনারেট
router.post('/generate', async (req, res) => {
  try {
    const email = (req.body.email || req.body.buyerEmail || '').trim().toLowerCase();
    if (!email || !email.includes('@')) return res.status(400).json({ message: 'Valid email required.' });
    if (isDisposableEmail(email)) return res.status(400).json({ message: 'Temporary emails are not allowed.' });

    const existing = await Coupon.findOne({ $or: [{ email }, { assignedEmail: email }, { ownerEmail: email }, { buyerEmail: email }] });
    if (existing) {
      const used = existing.isUsed || existing.usedCount >= (existing.maxUses || 1);
      return res.json({
        alreadyExists: true,
        isUsed: used,
        code: existing.code,
        message: used ? 'You already generated and used your 10% welcome coupon.' : 'You already generated a coupon! Use your active code:'
      });
    }

    const code = 'OGS-' + Math.random().toString(36).substring(2, 6).toUpperCase();
    await Coupon.create({ code, email, assignedEmail: email, discountPercent: 10, maxUses: 1, usedCount: 0, isUsed: false });
    res.status(201).json({ code, isUsed: false, message: '🎉 Success! Your one-time 10% OFF code:' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/coupons/validate — চেকআউটে কুপন যাচাই
router.post('/validate', async (req, res) => {
  try {
    const code = (req.body.code || req.body.couponCode || '').trim().toUpperCase();
    const email = (req.body.email || req.body.buyerEmail || req.body.userEmail || '').trim().toLowerCase();
    const coupon = await Coupon.findOne({ code }).lean();

    if (!coupon) return res.json({ valid: false, message: 'Invalid promo code.' });
    if (coupon.isUsed || coupon.usedCount >= (coupon.maxUses || 1)) return res.json({ valid: false, message: 'Promo code already used.' });

    const lockedEmail = (coupon.email || coupon.assignedEmail || coupon.ownerEmail || coupon.buyerEmail || '').trim().toLowerCase();
    if (lockedEmail && email && lockedEmail !== email) return res.json({ valid: false, message: 'This code is locked to a different email.' });

    res.json({ valid: true, code: coupon.code, discountPercent: coupon.discountPercent || 10 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin Coupon Routes
router.get('/admin/all', protect, adminOnly, async (_req, res) => res.json(await Coupon.find().sort({ createdAt: -1 })));
router.post('/admin/create', protect, adminOnly, async (req, res) => {
  try {
    res.status(201).json(await Coupon.create({ code: req.body.code?.trim().toUpperCase(), discountPercent: Number(req.body.discountPercent) || 10, maxUses: Number(req.body.maxUses) || 1 }));
  } catch (err) { res.status(400).json({ message: err.message }); }
});
router.delete('/admin/:id', protect, adminOnly, async (req, res) => {
  await Coupon.findByIdAndDelete(req.params.id);
  res.json({ message: 'Coupon deleted' });
});

export default router;
