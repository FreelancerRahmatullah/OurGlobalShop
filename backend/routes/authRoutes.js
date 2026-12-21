import express from "express";
import bcrypt from "bcryptjs";
import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";
import Otp from "../models/Otp.js";
import authAccountRoutes from "./authAccountRoutes.js";
import { generateToken, getMailTransporter, formatUserResponse } from "../utils/authHelpers.js";
import { sendWelcomeEmail } from "../utils/emailTemplates.js";

const router = express.Router();

router.use("/", authAccountRoutes);

// রেফারেল কোড থেকে রেফারার খুঁজে কাউন্ট বাড়ানোর হেল্পার
const applyReferralBonus = async (refCode, newUserEmail) => {
  if (!refCode) return "";
  const cleanCode = refCode.trim().toUpperCase();
  const referrer = await User.findOne({ referralCode: cleanCode });
  if (referrer && referrer.email !== newUserEmail) {
    referrer.referralCount = (referrer.referralCount || 0) + 1;
    await referrer.save();
    return cleanCode;
  }
  return "";
};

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
      from: `"OurGlobalShop Security" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your OurGlobalShop Verification Code",
      html: `<h3>Welcome to OurGlobalShop!</h3><p>Your 6-digit code is: <strong style="font-size:22px;color:#f57224;">${code}</strong></p>`,
    });

    res.json({ message: "Verification code sent to your email!" });
  } catch (err) {
    res.status(500).json({ message: `Email Error: ${err.message}` });
  }
});

// ২. নতুন বায়ার রেজিস্টার (রেফারেল কোড ও অটো Welcome Email সহ)
router.post("/register", async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const { name, password, otp, referralCode } = req.body;
    const validOtp = await Otp.findOne({ email, code: otp });
    if (!validOtp) return res.status(400).json({ message: "Invalid or expired verification code!" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const validReferrerCode = await applyReferralBonus(referralCode, email);
    const ownRefCode = "OGS-" + Math.random().toString(36).substring(2, 8).toUpperCase();

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      hasPassword: true,
      role: "buyer",
      referralCode: ownRefCode,
      referredBy: validReferrerCode,
    });
    await Otp.deleteMany({ email });
    sendWelcomeEmail(user.name, user.email);

    res.status(201).json({ user: formatUserResponse(user), token: generateToken(user._id, user.email, user.role) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ৩. ইমেইল ও পাসওয়ার্ড লগইন
router.post("/login", async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const { password } = req.body;
    const isAdminEmail = email === process.env.ADMIN_EMAIL?.trim().toLowerCase();

    const user = await User.findOne({ email });

    if (user && user.password && user.password !== "admin_env_managed") {
      const isMatch = await bcrypt.compare(password, user.password);
      if (isMatch) {
        if (!user.referralCode) {
          user.referralCode = "OGS-" + String(user._id).slice(-6).toUpperCase();
          await user.save();
        }
        const finalRole = isAdminEmail ? "admin" : user.role;
        return res.json({
          user: { ...formatUserResponse(user), role: finalRole },
          token: generateToken(isAdminEmail ? "admin-root" : user._id, email, finalRole),
        });
      }
    }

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

// ৪. Google (Gmail) বাটন দিয়ে লগইন (Auto Profile, Geo, Referral & Welcome Email সহ)
router.post("/google", async (req, res) => {
  try {
    const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    const ticket = await googleClient.verifyIdToken({
      idToken: req.body.credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const { name, email, picture } = ticket.getPayload();
    const cleanEmail = email.trim().toLowerCase();
    const assignedRole = cleanEmail === process.env.ADMIN_EMAIL?.trim().toLowerCase() ? "admin" : "buyer";
    const geo = req.body.geoInfo || {};

    let user = await User.findOne({ email: cleanEmail });
    if (!user) {
      const randomPass = await bcrypt.hash(Math.random().toString(36), 10);
      const validReferrerCode = await applyReferralBonus(req.body.referralCode, cleanEmail);
      const ownRefCode = "OGS-" + Math.random().toString(36).substring(2, 8).toUpperCase();

      user = await User.create({
        name: name || cleanEmail.split("@")[0],
        email: cleanEmail,
        password: randomPass,
        hasPassword: false,
        role: assignedRole,
        avatar: picture || "",
        country: geo.country || "United States",
        address: geo.address || "",
        zipCode: geo.zipCode || "",
        referralCode: ownRefCode,
        referredBy: validReferrerCode,
      });
      sendWelcomeEmail(user.name, user.email);
    } else {
      let updated = false;
      if (!user.avatar && picture) { user.avatar = picture; updated = true; }
      if (!user.address && geo.address) { user.address = geo.address; updated = true; }
      if (!user.zipCode && geo.zipCode) { user.zipCode = geo.zipCode; updated = true; }
      if (!user.referralCode) { user.referralCode = "OGS-" + String(user._id).slice(-6).toUpperCase(); updated = true; }
      if (updated) await user.save();
    }

    res.json({ user: formatUserResponse(user), token: generateToken(user._id, user.email, user.role) });
  } catch (err) {
    res.status(401).json({ message: "Google token verification failed" });
  }
});

export default router;
