import mongoose from "mongoose";
import { REQUEST_STATUS } from "@/constants";

const CampaignRequestSchema = new mongoose.Schema(
  {
    requestCode: { type: String, required: true, unique: true, index: true },
    brandUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    brandName: { type: String, default: "" },
    creatorId: { type: mongoose.Schema.Types.ObjectId, ref: "Creator", required: true, index: true },
    creatorName: { type: String, default: "" },
    creatorSlug: { type: String, default: "" },
    selectedService: {
      name: { type: String, required: true },
      description: { type: String, default: "" },
      minPrice: { type: Number, default: 0 },
      maxPrice: { type: Number, default: 0 },
      unit: { type: String, default: "" },
    },
    campaignTitle: { type: String, required: true, trim: true },
    campaignBrief: { type: String, default: "" },
    deliverables: { type: String, default: "" },
    budget: { type: Number, default: 0 },
    requestedDeadline: { type: Date, default: null },
    attachments: [{ type: String }],
    status: {
      type: String,
      enum: Object.values(REQUEST_STATUS),
      default: REQUEST_STATUS.NEW,
      index: true,
    },
    rejectionReason: { type: String, default: "" },
    adminNotes: { type: String, default: "", select: false },
  },
  { timestamps: true }
);

export default mongoose.models.CampaignRequest ||
  mongoose.model("CampaignRequest", CampaignRequestSchema);
