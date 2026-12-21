import express from "express";
import bcrypt from "bcryptjs";
import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";
import Otp from "../models/Otp.js";
import authAccountRoutes from "./authAccountRoutes.js";
import { generateToken, getMailTransporter, formatUserResponse } from "../utils/authHelpers.js";

const router = express.Router();

router.use("/", authAccountRoutes);

// ১. সাইন-আপ OTP পাঠানো
router.post("/send-otp", async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already registered. Please Sign In." });

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    await Otp.deleteMany({ email });
    await Otp.create({ email, code });

    await getMailTransporter().sendMail({
      from: `"OurGlobalService Security" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your OurGlobalService Verification Code",
      html: `<h3>Welcome to OurGlobalService!</h3><p>Your 6-digit code is: <strong style="font-size:22px;color:#f57224;">${code}</strong></p>`,
    });

    res.json({ message: "Verification code sent to your email!" });
  } catch (err) {
    res.status(500).json({ message: `Email Error: ${err.message}` });
  }
});

// ২. নতুন বায়ার রেজিস্টার
router.post("/register", async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const { name, password, otp } = req.body;
    const validOtp = await Otp.findOne({ email, code: otp });
    if (!validOtp) return res.status(400).json({ message: "Invalid or expired verification code!" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword, hasPassword: true, role: "buyer" });
    await Otp.deleteMany({ email });

    res.status(201).json({ user: formatUserResponse(user), token: generateToken(user._id, user.email, user.role) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ৩. ইমেইল ও পাসওয়ার্ড লগইন (ডাটাবেজের রিসেট পাসওয়ার্ড + .env অ্যাডমিন পাসওয়ার্ড দুটোই কাজ করবে)
router.post("/login", async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const { password } = req.body;
    const isAdminEmail = email === process.env.ADMIN_EMAIL?.trim().toLowerCase();

    const user = await User.findOne({ email });

    // ১) ডাটাবেজে ইউজার থাকলে তার সেভ/রিসেট করা পাসওয়ার্ড মিলিয়ে দেখবে
    if (user && user.password && user.password !== "admin_env_managed") {
      const isMatch = await bcrypt.compare(password, user.password);
      if (isMatch) {
        const finalRole = isAdminEmail ? "admin" : user.role;
        return res.json({
          user: { ...formatUserResponse(user), role: finalRole },
          token: generateToken(isAdminEmail ? "admin-root" : user._id, email, finalRole),
        });
      }
    }

    // ২) অ্যাডমিন ইমেইল হলে .env-এর ডিফল্ট পাসওয়ার্ড দিয়েও ঢুকতে পারবে
    if (isAdminEmail && password === process.env.ADMIN_PASSWORD) {
      return res.json({
        user: {
          id: "admin-root",
          name: user?.name || "OGS Admin",
          email,
          role: "admin",
          avatar: user?.avatar || "",
          hasPassword: true,
        },
        token: generateToken("admin-root", email, "admin"),
      });
    }

    return res.status(401).json({ message: "Wrong password! Check your password or use Forgot Password." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ৪. Google (Gmail) বাটন দিয়ে লগইন
router.post("/google", async (req, res) => {
  try {
    const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    const ticket = await googleClient.verifyIdToken({ idToken: req.body.credential, audience: process.env.GOOGLE_CLIENT_ID });
    const { name, email } = ticket.getPayload();
    const cleanEmail = email.trim().toLowerCase();
    const assignedRole = cleanEmail === process.env.ADMIN_EMAIL?.trim().toLowerCase() ? "admin" : "buyer";

    let user = await User.findOne({ email: cleanEmail });
    if (!user) {
      const randomPass = await bcrypt.hash(Math.random().toString(36), 10);
      user = await User.create({ name, email: cleanEmail, password: randomPass, hasPassword: false, role: assignedRole });
    } else if (user.role !== assignedRole) {
      user.role = assignedRole;
      await user.save();
    }

    res.json({ user: formatUserResponse(user), token: generateToken(user._id, user.email, user.role) });
  } catch (err) {
    res.status(401).json({ message: "Google token verification failed" });
  }
});

export default router;
