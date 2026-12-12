import mongoose from "mongoose";
import { ACCOUNT_STATUS, VERIFICATION_STATUS } from "@/constants";

const PortfolioItemSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, default: "Portfolio Sample" },
    mediaType: { type: String, enum: ["image", "video"], default: "image" },
    url: { type: String, required: true },
    thumbnailUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

const CreatorSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null, index: true },
    externalId: { type: String, trim: true, index: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    username: { type: String, required: true, trim: true },
    bio: { type: String, trim: true, default: "" },
    image: { type: String, default: "" },
    category: { type: String, trim: true, default: "Beauty & Skincare", index: true },
    platform: { type: String, trim: true, default: "Instagram", index: true },
    location: { type: String, trim: true, default: "", index: true },
    languages: [{ type: String }],
    followers: { type: Number, default: 0 },
    followersDisplay: { type: String, default: "0" },
    projects: { type: Number, default: 0 },
    price: { type: Number, default: 0 },
    engagementRate: { type: String, default: "" },
    avgReelViews: { type: String, default: "" },
    instagramUrl: { type: String, default: "" },
    rateCard: {
      reel: { type: Number, default: 0 },
      story: { type: Number, default: 0 },
      staticPost: { type: Number, default: 0 },
      ugcVideo: { type: Number, default: 0 },
      bundle: { type: Number, default: 0 },
    },
    portfolio: [PortfolioItemSchema],
    availability: {
      isAvailable: { type: Boolean, default: true },
      weeklyCapacity: { type: Number, default: 3 },
      turnaroundDays: { type: Number, default: 5 },
      notes: { type: String, default: "" },
    },
    verificationStatus: {
      type: String,
      enum: Object.values(VERIFICATION_STATUS),
      default: VERIFICATION_STATUS.NOT_SUBMITTED,
      index: true,
    },
    accountStatus: {
      type: String,
      enum: Object.values(ACCOUNT_STATUS),
      default: ACCOUNT_STATUS.ACTIVE,
      index: true,
    },
    isFeatured: { type: Boolean, default: false, index: true },
    profileSource: { type: String, enum: ["self", "admin", "seed"], default: "self" },
    // Admin-only private fields (never expose in public creator APIs)
    adminNotes: { type: String, default: "", select: false },
    kycStatus: { type: String, default: "Pending", select: false },
  },
  { timestamps: true }
);

CreatorSchema.index({ name: "text", username: "text", category: "text" });

export default mongoose.models.Creator || mongoose.model("Creator", CreatorSchema);
