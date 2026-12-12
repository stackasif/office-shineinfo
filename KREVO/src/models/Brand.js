import mongoose from "mongoose";
import { ACCOUNT_STATUS, VERIFICATION_STATUS } from "@/constants";

const BrandSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    brandName: { type: String, required: true, trim: true },
    businessName: { type: String, trim: true, default: "" },
    category: { type: String, trim: true, default: "" },
    contactPerson: { type: String, trim: true, default: "" },
    email: { type: String, trim: true, lowercase: true, default: "" },
    phone: { type: String, trim: true, default: "" },
    website: { type: String, trim: true, default: "" },
    instagram: { type: String, trim: true, default: "" },
    location: { type: String, trim: true, default: "" },
    companySize: { type: String, trim: true, default: "" },
    description: { type: String, trim: true, default: "" },
    logoUrl: { type: String, default: "" },
    verificationStatus: {
      type: String,
      enum: Object.values(VERIFICATION_STATUS),
      default: VERIFICATION_STATUS.NOT_SUBMITTED,
    },
    accountStatus: {
      type: String,
      enum: Object.values(ACCOUNT_STATUS),
      default: ACCOUNT_STATUS.ACTIVE,
    },
  },
  { timestamps: true }
);

BrandSchema.index({ brandName: "text", category: 1 });

export default mongoose.models.Brand || mongoose.model("Brand", BrandSchema);
