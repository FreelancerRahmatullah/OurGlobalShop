import mongoose from "mongoose";

const customRequestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    contact: { type: String, required: true },
    platform: { type: String, required: true },
    details: { type: String, required: true },
    status: { type: String, enum: ["New", "Contacted"], default: "New" },
  },
  { timestamps: true }
);

export default mongoose.model("CustomRequest", customRequestSchema);
