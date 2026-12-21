import express from "express";
import Order from "../models/Order.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import Coupon from "../models/Coupon.js";
import nodemailer from "nodemailer";

const router = express.Router();

// POST /api/orders — Buyer places a Paddle or Pay-on-Delivery (COD) order
router.post("/", async (req, res) => {
  if (req.body.couponCode) {
    const cp = await Coupon.findOne({
      code: req.body.couponCode.toUpperCase(),
    });
    if (cp) {
      cp.usedCount += 1;
      if (cp.usedCount >= cp.maxUses) cp.isUsed = true;
      await cp.save();
    }
  }
  try {
    const order = await Order.create(req.body);
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/orders/my/:email — Buyer fetches their purchased accounts & credentials
router.get("/my/:email", protect, async (req, res) => {
  if (req.user.email !== req.params.email && req.user.role !== "admin") {
    return res
      .status(403)
      .json({ message: "Access denied: You can only view your own orders." });
  }
  const orders = await Order.find({ buyerEmail: req.params.email }).sort({
    createdAt: -1,
  });
  res.json(orders);
});

// GET /api/orders/admin/all — Admin views all customer orders
router.get("/admin/all", protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/orders/admin/deliver/:orderId — Admin dispatches credentials to buyer
router.put("/admin/deliver/:orderId", protect, adminOnly, async (req, res) => {
  try {
    const updated = await Order.findOneAndUpdate(
      { orderId: req.params.orderId },
      { status: "Delivered", credentials: req.body.credentials },
      { new: true },
    );

    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// কাস্টমারের ইমেইলে অটোমেটিক ডেলিভারি নোটিফিকেশন পাঠানো হচ্ছে
try {
  const transporter = nodemailer.createTransport({
    host: "https://gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS?.replace(/\s+/g, ""),
    },
  });

  await transporter.sendMail({
    from: `"OurGlobalService Delivery" <${process.env.EMAIL_USER}>`,
    to: updatedOrder.buyerEmail,
    subject: `Order Delivered: ${updatedOrder.orderId} — OurGlobalService`,
    html: `
          <div style="font-family:sans-serif;padding:24px;border:1px solid #e5e7eb;border-radius:10px;max-width:520px;">
            <h2 style="color:#001430;">Your Verified Account is Ready! ✓</h2>
            <p>Hello, your order <strong>${updatedOrder.orderId}</strong> for <strong>${updatedOrder.productTitle}</strong> has been delivered.</p>
            <p>Please log in to your <strong>Buyer Dashboard -> Order History</strong> on <strong>ourglobalservice.com</strong> and click <strong>View Credentials</strong> to copy your login details.</p>
            <p style="color:#6b7280;font-size:12px;margin-top:20px;">Thank you for trusting OurGlobalService • 24/7 Support Active</p>
          </div>
        `,
  });
} catch (mailErr) {
  console.error("Delivery Email Notice:", mailErr.message);
}

// POST /api/orders/paddle-webhook — Automatic payment confirmation from Paddle
router.post("/paddle-webhook", async (req, res) => {
  try {
    const event = req.body;
    if (event.event_type === "transaction.completed") {
      const orderId = event.data?.custom_data?.orderId;
      const txnId = event.data?.id;
      if (orderId) {
        await Order.findOneAndUpdate(
          { orderId },
          { paymentStatus: "Paid", paddleTransactionId: txnId },
        );
      }
    }
    res.status(200).json({ received: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// POST /api/orders/track — লগইন ছাড়াই Order ID ও Email দিয়ে নিরাপদ অর্ডার ট্র্যাকিং
router.post("/track", async (req, res) => {
  try {
    const orderId = req.body.orderId?.trim().toUpperCase();
    const email = req.body.email?.trim().toLowerCase();

    if (!orderId || !email) {
      return res
        .status(400)
        .json({ message: "Both Order ID and Delivery Email are required." });
    }

    const order = await Order.findOne({
      orderId,
      buyerEmail: { $regex: new RegExp(`^${email}$`, "i") },
    });

    if (!order) {
      return res
        .status(404)
        .json({ message: "No order found matching this Order ID and Email." });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/orders/:orderId — অ্যাডমিন টেস্ট বা ভুয়া অর্ডার ডিলিট করার রাউট
router.delete('/:orderId', protect, adminOnly, async (req, res) => {
  try {
    await Order.findOneAndDelete({ orderId: req.params.orderId });
    res.json({ message: 'Order deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


export default router;
