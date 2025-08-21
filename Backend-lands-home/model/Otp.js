import mongoose from "mongoose";

const OtpSchema = new mongoose.Schema(
  {
    contact: { type: String, required: true, index: true },           
    type: { type: String, enum: ["email", "phone"], required: true },
    code: { type: String, required: true },                            
    attempts: { type: Number, default: 0 },
    verified: { type: Boolean, default: false },
    expiresAt: { type: Date, required: true, index: true }
  },
  { timestamps: true }
);

// Optional TTL index for auto-cleanup (expiresAt in the past)
// In Atlas/local Mongo, we can add TTL by setting expireAfterSeconds: 0 on expiresAt
OtpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model("Otp", OtpSchema);
