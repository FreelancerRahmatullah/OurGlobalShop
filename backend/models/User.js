import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    hasPassword: { type: Boolean, default: true },
    role: { type: String, enum: ["buyer", "admin"], default: "buyer" },
    avatar: { type: String, default: "" },
    country: { type: String, default: "United States" },
    address: { type: String, default: "" },
    zipCode: { type: String, default: "" },
    contactHandle: { type: String, default: "" },
    preferredPayment: {
      type: String,
      default: "Global Cards, Apple Pay & PayPal",
    },
    cryptoWallet: { type: String, default: "" },
    referralCode: { type: String, unique: true, sparse: true },
    referredBy: { type: String, default: "" },
    walletBalance: { type: Number, default: 0 },
    referralCount: { type: Number, default: 0 },
    tokenVersion: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
