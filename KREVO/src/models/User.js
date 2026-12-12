import mongoose from "mongoose";
import { ROLES, ACCOUNT_STATUS } from "@/constants";

const UserSchema = new mongoose.Schema(
  {
    firebaseUid: { type: String, required: true, unique: true, index: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, trim: true, default: "" },
    role: {
      type: String,
      enum: [ROLES.BRAND, ROLES.CREATOR, ROLES.ADMIN],
      default: ROLES.BRAND,
      index: true,
    },
    accountStatus: {
      type: String,
      enum: Object.values(ACCOUNT_STATUS),
      default: ACCOUNT_STATUS.ACTIVE,
    },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
