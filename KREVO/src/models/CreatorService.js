import mongoose from "mongoose";

const CreatorServiceSchema = new mongoose.Schema(
  {
    creatorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Creator",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: "" },
    minPrice: { type: Number, required: true, min: 0 },
    maxPrice: { type: Number, min: 0 },
    unit: { type: String, default: "per video" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.CreatorService ||
  mongoose.model("CreatorService", CreatorServiceSchema);
