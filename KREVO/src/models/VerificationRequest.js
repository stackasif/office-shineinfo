import mongoose from "mongoose";
import { VERIFICATION_STATUS } from "@/constants";

const VerificationRequestSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: { type: String, enum: ["creator", "brand"], required: true, index: true },
    applicantName: { type: String, default: "" },
    instagramUrl: { type: String, default: "" },
    website: { type: String, default: "" },
    notes: { type: String, default: "" },
    status: {
      type: String,
      enum: [
        VERIFICATION_STATUS.PENDING,
        VERIFICATION_STATUS.VERIFIED,
        VERIFICATION_STATUS.REJECTED,
      ],
      default: VERIFICATION_STATUS.PENDING,
      index: true,
    },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true }
);

export default mongoose.models.VerificationRequest ||
  mongoose.model("VerificationRequest", VerificationRequestSchema);
