import mongoose from "mongoose";

const SavedCreatorSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    creatorId: { type: mongoose.Schema.Types.ObjectId, ref: "Creator", required: true },
  },
  { timestamps: true }
);

SavedCreatorSchema.index({ userId: 1, creatorId: 1 }, { unique: true });

export default mongoose.models.SavedCreator ||
  mongoose.model("SavedCreator", SavedCreatorSchema);
