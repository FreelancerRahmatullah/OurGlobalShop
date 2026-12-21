import express from 'express';
import ChatTicket from '../models/ChatTicket.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// POST /api/chat/send — Customer sends a live message
router.post('/send', async (req, res) => {
  try {
    const { sessionId, customerName, customerEmail, orderId, text, fileUrl } = req.body;
    let ticket = await ChatTicket.findOne({ sessionId });
    const msgObj = { sender: 'customer', text: text || '', fileUrl: fileUrl || '' };

    if (!ticket) {
      ticket = await ChatTicket.create({
        sessionId,
        customerName: customerName || 'Guest Buyer',
        customerEmail: customerEmail || 'Guest Buyer',
        orderId: orderId || '',
        messages: [msgObj]
      });
    } else {
      ticket.status = 'Open';
      ticket.expiresAt = null;
      if (orderId) ticket.orderId = orderId;
      ticket.messages.push(msgObj);
      await ticket.save();
    }
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// GET /api/chat/:sessionId — Customer polls for admin replies
router.get('/:sessionId', async (req, res) => {
  try {
    const ticket = await ChatTicket.findOne({ sessionId: req.params.sessionId });
    res.json(ticket || { messages: [] });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/chat/admin/all — Admin fetches all active customer chats
router.get('/admin/all', protect, adminOnly, async (req, res) => {
  try {
    const tickets = await ChatTicket.find().sort({ updatedAt: -1 });
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/chat/admin/reply/:sessionId — Admin replies to a specific customer
router.post('/admin/reply/:sessionId', protect, adminOnly, async (req, res) => {
  try {
    const ticket = await ChatTicket.findOne({ sessionId: req.params.sessionId });
    if (!ticket) return res.status(404).json({ message: 'Chat session not found' });

    ticket.messages.push({ sender: 'admin', text: req.body.text });
    await ticket.save();
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/chat/admin/resolve/:sessionId — Mark solved & auto-delete after 24 hours
router.put('/admin/resolve/:sessionId', protect, adminOnly, async (req, res) => {
  try {
    const deleteAfter24h = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const ticket = await ChatTicket.findOneAndUpdate(
      { sessionId: req.params.sessionId },
      { status: 'Resolved', expiresAt: deleteAfter24h },
      { new: true }
    );
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
