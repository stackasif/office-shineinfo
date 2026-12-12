import mongoose from "mongoose";

const HomepageContentSchema = new mongoose.Schema(
  {
    key: { type: String, default: "main", unique: true },
    heroTitle: {
      type: String,
      default: "Connect Brands With Verified UGC Creators",
    },
    heroSubtitle: {
      type: String,
      default:
        "Discover vetted Indian UGC creators, review portfolios, and launch high-converting campaigns.",
    },
    announcementBanner: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.models.HomepageContent ||
  mongoose.model("HomepageContent", HomepageContentSchema);
