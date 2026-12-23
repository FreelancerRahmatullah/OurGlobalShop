import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Otp from "../models/Otp.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import {
  getMailTransporter,
  formatUserResponse,
} from "../utils/authHelpers.js";

const router = express.Router();

// ১. প্রোফাইল ছবি ও তথ্য আপডেট
router.put("/profile", protect, async (req, res) => {
  try {
    const {
      name,
      country,
      address,
      zipCode,
      contactHandle,
      preferredPayment,
      cryptoWallet,
      avatar,
    } = req.body;
    let updatedUser;

    if (req.user.id === "admin-root") {
      updatedUser = await User.findOneAndUpdate(
        { email: req.user.email },
        {
          name: name || "OGS Admin",
          email: req.user.email,
          password: "admin_env_managed",
          role: "admin",
          avatar,
        },
        { new: true, upsert: true },
      ).select("-password");
      return res.json({
        user: { ...formatUserResponse(updatedUser), id: "admin-root" },
        message: "Profile updated!",
      });
    }

    updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      {
        name,
        country,
        address,
        zipCode,
        contactHandle,
        preferredPayment,
        cryptoWallet,
        avatar,
      },
      { new: true },
    ).select("-password");

    res.json({
      user: formatUserResponse(updatedUser),
      message: "Profile & photo updated successfully!",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ২. পাসওয়ার্ড পরিবর্তন বা Google ইউজারের জন্য নতুন পাসওয়ার্ড সেট করার রাউট
router.put("/change-password", protect, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // যদি ইউজার Current Password দিয়ে থাকে এবং তা ডাটাবেজের সাথে না মেলে
    if (currentPassword && user.hasPassword === true) {
      const isMatch = await bcrypt.compare(currentPassword, user.password);
      if (!isMatch)
        return res
          .status(400)
          .json({ message: "Current password is incorrect!" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.hasPassword = true;
    await user.save();
    res.json({ message: "Password saved successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ৩. অ্যাডমিন প্যানেলে সব বায়ার দেখার রাউট
router.get("/customers", protect, adminOnly, async (req, res) => {
  try {
    const customers = await User.find({ role: "buyer" })
      .select("-password")
      .sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ৪. Forgot Password - OTP পাঠানো
router.post("/forgot-password/send-otp", async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user)
      return res
        .status(404)
        .json({ message: "No account found with this email." });

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    await Otp.deleteMany({ email });
    await Otp.create({ email, code });

    await getMailTransporter().sendMail({
      from: `"OurGlobalShop Security" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Password Reset Code — OurGlobalShop",
      html: `<h3>Password Reset Request</h3><p>Your 6-digit reset code is: <strong style="font-size:22px;color:#f57224;">${code}</strong></p>`,
    });

    res.json({ message: "Password reset code sent to your email!" });
  } catch (err) {
    res.status(500).json({ message: `Email Error: ${err.message}` });
  }
});

// ৫. Forgot Password - কোড যাচাই করে নতুন পাসওয়ার্ড সেভ (Admin ও Buyer উভয়ের জন্য)
router.post("/forgot-password/reset", async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const { otp, newPassword } = req.body;
    const validOtp = await Otp.findOne({ email, code: otp });
    if (!validOtp)
      return res
        .status(400)
        .json({ message: "Invalid or expired reset code!" });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const isAdmin = email === process.env.ADMIN_EMAIL?.toLowerCase();

    await User.findOneAndUpdate(
      { email },
      {
        $set: { password: hashedPassword, hasPassword: true },
        $setOnInsert: {
          name: isAdmin ? "OGS Admin" : email.split("@")[0],
          email,
          role: isAdmin ? "admin" : "buyer",
        },
      },
      { upsert: true, new: true },
    );
    await Otp.deleteMany({ email });

    res.json({ message: "Password reset successful! Please Sign In." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// অন্য সব অজানা ডিভাইস থেকে লগআউট করার সিকিউরিটি রাউট
router.post("/logout-all-devices", protect, async (req, res) => {
  try {
    if (req.user.id === "admin-root") {
      return res.json({
        message: "All other sessions invalidated!",
        token: generateToken("admin-root", req.user.email, "admin", 1),
      });
    }
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $inc: { tokenVersion: 1 } },
      { new: true },
    );
    const newToken = generateToken(
      user._id,
      user.email,
      user.role,
      user.tokenVersion,
    );
    res.json({
      message: "All unknown devices have been signed out!",
      token: newToken,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
