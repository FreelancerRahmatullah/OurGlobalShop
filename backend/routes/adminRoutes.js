import express from 'express';
import mongoose from 'mongoose';
import User from '../models/User.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET /api/admin/customers — সব রেজিস্টার্ড বায়ার দেখা
router.get('/customers', protect, adminOnly, async (req, res) => {
  try {
    const customers = await User.find({ role: 'buyer' }).select('-password').sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/admin/customers/:id — কাস্টমার ও তার সব ডাটা সম্পূর্ণভাবে মুছে ফেলা (Zero Model Import Error)
router.delete('/customers/:id', protect, adminOnly, async (req, res) => {
  try {
    const targetUser = await User.findById(req.params.id);
    if (!targetUser) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    const email = targetUser.email.trim().toLowerCase();
    const db = mongoose.connection.db;

    await Promise.all([
      User.findByIdAndDelete(req.params.id),
      db.collection('orders').deleteMany({ $or: [{ buyerEmail: email }, { email }] }),
      db.collection('coupons').deleteMany({ $or: [{ email }, { assignedEmail: email }, { ownerEmail: email }, { buyerEmail: email }] }),
      db.collection('reviews').deleteMany({ buyerEmail: email }),
      db.collection('chats').deleteMany({ customerEmail: email }),
      db.collection('chatsessions').deleteMany({ customerEmail: email }),
      db.collection('customrequests').deleteMany({ $or: [{ contact: email }, { contactHandle: email }] })
    ]);

    res.json({ message: 'Customer and all associated database records wiped cleanly!' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
