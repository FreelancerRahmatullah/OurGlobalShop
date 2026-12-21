import express from "express";
import CustomRequest from "../models/CustomRequest.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// ১. বায়ার কাস্টম অর্ডার রিকোয়েস্ট সাবমিট করার পাবলিক রাউট
router.post("/", async (req, res) => {
  try {
    const created = await CustomRequest.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ২. অ্যাডমিন প্যানেল থেকে সব কাস্টম রিকোয়েস্ট দেখা, স্ট্যাটাস আপডেট ও ডিলিট করা
router.get("/admin/all", protect, adminOnly, async (req, res) => {
  const list = await CustomRequest.find().sort({ createdAt: -1 });
  res.json(list);
});

router.put("/admin/:id", protect, adminOnly, async (req, res) => {
  const updated = await CustomRequest.findByIdAndUpdate(req.params.id, { status: "Contacted" }, { new: true });
  res.json(updated);
});

router.delete("/admin/:id", protect, adminOnly, async (req, res) => {
  await CustomRequest.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
