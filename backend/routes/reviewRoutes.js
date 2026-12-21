import express from 'express';
import Review from '../models/Review.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// ১. সব ভেরিফাইড কাস্টমার রিভিউ দেখার পাবলিক রাউট
router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 }).limit(20);
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ২. ডেলিভারি পাওয়া বায়ার রিভিউ সাবমিট করার রাউট
router.post('/', protect, async (req, res) => {
  try {
    const { orderId, productTitle, buyerName, rating, comment } = req.body;
    const exists = await Review.findOne({ orderId });
    if (exists) return res.status(400).json({ message: 'You have already reviewed this order!' });

    const created = await Review.create({ orderId, productTitle, buyerName, rating, comment });
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
