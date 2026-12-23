import express from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import Coupon from "../models/Coupon.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { getMailTransporter } from "../utils/authHelpers.js";
import { sendOrderReceiptEmail } from "../utils/emailTemplates.js";

const router = express.Router();

// অটোমেটিক ডেলিভারি ইমেইল পাঠানোর হেল্পার
const sendDeliveryEmail = async (order) => {
  if (!order?.buyerEmail || !process.env.EMAIL_USER) return;
  try {
    await getMailTransporter().sendMail({
      from: `"OurGlobalShop Delivery" <${process.env.EMAIL_USER}>`,
      to: order.buyerEmail,
      subject: `✅ Order Delivered: ${order.orderId} — OurGlobalShop`,
      html: `
        <div style="font-family:sans-serif;padding:24px;border:1px solid #e5e7eb;border-radius:12px;max-width:520px;">
          <h2 style="color:#001430;margin-top:0;">Your Order is Ready! ✓</h2>
          <p>Hello, your order <strong>${order.orderId}</strong> for <strong>${order.productTitle}</strong> has been delivered.</p>
          <p>Please sign in to your <strong>Buyer Dashboard → Order History</strong> on <strong>ourglobalshop.com</strong> and click <strong>View Details</strong> to access your package.</p>
          <p style="color:#6b7280;font-size:12px;margin-top:20px;">Thank you for trusting OurGlobalShop • 24/7 Support Active</p>
        </div>
      `,
    });
  } catch (err) {
    console.error("Delivery Email Notice:", err.message);
  }
};

// অর্ডার ডেলিভারি হলে রেফারারের ওয়ালেটে ১০% কমিশন যোগ করার হেল্পার
const creditReferrerBonus = async (order) => {
  try {
    const buyer = await User.findOne({ email: order.buyerEmail });
    if (buyer?.referredBy) {
      const commission = Number((Number(order.amount || 0) * 0.1).toFixed(2));
      if (commission > 0) {
        await User.findOneAndUpdate({ referralCode: buyer.referredBy }, { $inc: { walletBalance: commission } });
      }
    }
  } catch {}
};

// POST /api/orders — অর্ডার তৈরি, প্রাইস গার্ড, Crypto TxID চেক ও অটো-ডেলিভারি
router.post("/", async (req, res) => {
  try {
    const orderPayload = { ...req.body };

    // ১. প্রাইস টেম্পারিং গার্ড (আসল দামের চেয়ে অস্বাভাবিক কম দাম ব্লক করবে)
    if (orderPayload.productId && !String(orderPayload.productId).startsWith("custom-bundle")) {
      const realProd = await Product.findById(orderPayload.productId).catch(() => null);
      if (realProd && Number(orderPayload.amount) < Number(realProd.price) * 0.7) {
        return res.status(400).json({ message: "Security Shield: Price manipulation detected and blocked!" });
      }
    }

    // ২. Crypto TxID অ্যান্টি-ফ্রড চেক (একই TxID দুবার ব্যবহার রোধ)
    const method = String(orderPayload.paymentMethod || "").toLowerCase();
    if (method === "crypto") {
      const txPart = String(orderPayload.contactHandle || "").split("| TxID:")[1]?.trim();
      if (!txPart || txPart.length < 8) {
        return res.status(400).json({ message: "Valid Crypto Transaction ID (TxID) is required." });
      }
      const duplicateTx = await Order.findOne({ contactHandle: { $regex: txPart, $options: "i" } });
      if (duplicateTx) {
        return res.status(400).json({ message: "Security Alert: This Transaction ID (TxID) has already been used!" });
      }
    }

    // ৩. কুপন ব্যবহারের কাউন্ট আপডেট
    if (orderPayload.couponCode) {
      const cp = await Coupon.findOne({ code: orderPayload.couponCode.toUpperCase() });
      if (cp) {
        cp.usedCount += 1;
        if (cp.usedCount >= (cp.maxUses || 1)) cp.isUsed = true;
        await cp.save();
      }
    }

    // ৪. ভেরিফাইড Paddle বা Wallet পেমেন্টে ভল্ট থেকে অটো-ডেলিভারি
    const isVerifiedInstantPay = (method === "paddle" && orderPayload.paymentStatus === "Paid") || method === "wallet_credit";
    if (isVerifiedInstantPay && orderPayload.productId) {
      const prod = await Product.findById(orderPayload.productId).catch(() => null);
      if (prod?.autoStockPool?.length > 0) {
        orderPayload.credentials = prod.autoStockPool.shift();
        prod.stock = Math.max(0, prod.autoStockPool.length);
        await prod.save();
        orderPayload.status = "Delivered";
      }
    }

    const order = await Order.create(orderPayload);
    sendOrderReceiptEmail(order);

    if (order.status === "Delivered") {
      sendDeliveryEmail(order);
      creditReferrerBonus(order);
    }
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/orders/my/:email — বায়ারের নিজের অর্ডার দেখা
router.get("/my/:email", protect, async (req, res) => {
  if (req.user.email !== req.params.email && req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied: You can only view your own orders." });
  }
  const orders = await Order.find({ buyerEmail: req.params.email }).sort({ createdAt: -1 });
  res.json(orders);
});

// GET /api/orders/admin/all — অ্যাডমিন সব অর্ডার দেখা
router.get("/admin/all", protect, adminOnly, async (_req, res) => {
  try {
    res.json(await Order.find().sort({ createdAt: -1 }));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/orders/admin/deliver/:orderId — অ্যাডমিন ডেলিভারি ও ইমেইল নোটিফিকেশন
router.put("/admin/deliver/:orderId", protect, adminOnly, async (req, res) => {
  try {
    const updatedOrder = await Order.findOneAndUpdate(
      { orderId: req.params.orderId },
      { status: "Delivered", credentials: req.body.credentials },
      { new: true }
    );
    if (!updatedOrder) return res.status(404).json({ message: "Order not found!" });

    await sendDeliveryEmail(updatedOrder);
    await creditReferrerBonus(updatedOrder);
    res.json(updatedOrder);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// POST /api/orders/paddle-webhook — Paddle পেমেন্ট কনফার্মেশন
router.post("/paddle-webhook", async (req, res) => {
  try {
    const event = req.body;
    if (event.event_type === "transaction.completed") {
      const orderId = event.data?.custom_data?.orderId;
      if (orderId) {
        await Order.findOneAndUpdate({ orderId }, { paymentStatus: "Paid", paddleTransactionId: event.data?.id });
      }
    }
    res.status(200).json({ received: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/orders/track — গেস্ট অর্ডার ট্র্যাকিং
router.post("/track", async (req, res) => {
  try {
    const orderId = req.body.orderId?.trim().toUpperCase();
    const email = req.body.email?.trim().toLowerCase();
    if (!orderId || !email) return res.status(400).json({ message: "Both Order ID and Delivery Email are required." });

    const order = await Order.findOne({ orderId, buyerEmail: { $regex: new RegExp(`^${email}$`, "i") } });
    if (!order) return res.status(404).json({ message: "No order found matching this Order ID and Email." });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/orders/:orderId — অর্ডার ডিলিট
router.delete("/:orderId", protect, adminOnly, async (req, res) => {
  try {
    await Order.findOneAndDelete({ orderId: req.params.orderId });
    res.json({ message: "Order deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
