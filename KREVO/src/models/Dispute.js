import mongoose from "mongoose";

const DisputeSchema = new mongoose.Schema(
  {
    collaborationId: { type: mongoose.Schema.Types.ObjectId, ref: "Collaboration", default: null },
    reportedByUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    status: { type: String, enum: ["Open", "Under Review", "Resolved"], default: "Open" },
  },
  { timestamps: true }
);

export default mongoose.models.Dispute ||
  mongoose.model("Dispute", DisputeSchema);
