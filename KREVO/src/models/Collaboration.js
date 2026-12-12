import mongoose from "mongoose";
import { COLLABORATION_STATUS } from "@/constants";

const CollaborationSchema = new mongoose.Schema(
  {
    campaignRequestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CampaignRequest",
      required: true,
      unique: true,
    },
    brandUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    brandName: { type: String, default: "" },
    creatorId: { type: mongoose.Schema.Types.ObjectId, ref: "Creator", required: true, index: true },
    creatorName: { type: String, default: "" },
    title: { type: String, required: true, trim: true },
    deliverables: { type: String, default: "" },
    budget: { type: Number, default: 0 },
    deadline: { type: Date, default: null },
    status: {
      type: String,
      enum: Object.values(COLLABORATION_STATUS),
      default: COLLABORATION_STATUS.ACTIVE,
      index: true,
    },
    submittedContentUrl: { type: String, default: "" },
    revisionNotes: { type: String, default: "" },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export default mongoose.models.Collaboration ||
  mongoose.model("Collaboration", CollaborationSchema);
