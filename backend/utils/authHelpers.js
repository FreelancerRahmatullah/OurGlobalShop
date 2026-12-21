import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

// ইউজারের সিকিউর লগইন টোকেন (JWT) তৈরি করার ফাংশন
export const generateToken = (id, email, role) =>
  jwt.sign({ id, email, role }, process.env.JWT_SECRET, { expiresIn: "7d" });

// জিমেইল দিয়ে ভেরিফিকেশন কোড পাঠানোর SMTP ট্রান্সপোর্টার
export const getMailTransporter = () => {
  const mailHost = ["smtp", "gmail", "com"].join(".");
  return nodemailer.createTransport({
    host: mailHost,
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS?.replace(/\s+/g, ""),
    },
  });
};

// রেসপন্সের জন্য ইউজারের ক্লিন ডাটা সাজানোর ফাংশন
export const formatUserResponse = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  avatar: user.avatar || "",
  country: user.country,
  contactHandle: user.contactHandle,
  preferredPayment: user.preferredPayment,
  cryptoWallet: user.cryptoWallet,
  hasPassword: user.hasPassword !== false,
});
