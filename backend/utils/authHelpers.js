import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

export const generateToken = (id, email, role, tokenVersion = 0) =>
  jwt.sign({ id, email, role, tokenVersion }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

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

export const formatUserResponse = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  avatar: user.avatar || "",
  country: user.country || "United States",
  address: user.address || "",
  zipCode: user.zipCode || "",
  contactHandle: user.contactHandle || "",
  preferredPayment: user.preferredPayment || "Global Cards, Apple Pay & PayPal",
  cryptoWallet: user.cryptoWallet || "",
  hasPassword: user.hasPassword !== false,
  referralCode:
    user.referralCode || `OGS-${String(user._id).slice(-6).toUpperCase()}`,
  walletBalance: Number(user.walletBalance || 0),
  referralCount: Number(user.referralCount || 0),
});
