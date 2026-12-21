import express from 'express';
import StoreSetting from '../models/StoreSetting.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// ১. স্টোরের সেটিংস দেখার পাবলিক রাউট (সবার জন্য উন্মুক্ত)
router.get('/', async (req, res) => {
  try {
    let settings = await StoreSetting.findOne({ key: 'main_store' });
    if (!settings) {
      settings = await StoreSetting.create({ key: 'main_store' });
    }
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ২. অ্যাডমিন প্যানেল থেকে WhatsApp, Telegram ও Wallet আপডেট করার রাউট
router.put('/', protect, adminOnly, async (req, res) => {
  try {
    const updated = await StoreSetting.findOneAndUpdate(
      { key: 'main_store' },
      req.body,
      { new: true, upsert: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
