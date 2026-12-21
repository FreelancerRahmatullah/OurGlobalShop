import express from 'express';
import User from '../models/User.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET /api/admin/customers — Admin fetches all registered buyers
router.get('/customers', protect, adminOnly, async (req, res) => {
  try {
    const customers = await User.find({ role: 'buyer' }).select('-password').sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/admin/customers/:id — Admin deletes/bans a customer account
router.delete('/customers/:id', protect, adminOnly, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Customer removed successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
