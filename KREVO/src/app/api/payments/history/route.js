import { ok, fail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Payment from "@/models/Payment";
import Creator from "@/models/Creator";
import { ROLES } from "@/constants";

export async function GET(request) {
  try {
    const user = await requireAuth(request);
    await connectDB();

    if (user.role === ROLES.ADMIN) {
      const list = await Payment.find({}).sort({ createdAt: -1 }).lean();
      return ok(list, "All payment records retrieved.");
    }

    if (user.role === ROLES.CREATOR) {
      const creator = await Creator.findOne({ userId: user._id }).lean();
      if (!creator) return ok([], "No creator profile found.");
      const list = await Payment.find({ creatorId: creator._id })
        .sort({ createdAt: -1 })
        .lean();
      return ok(list, "Creator payment history retrieved.");
    }

    const list = await Payment.find({ brandUserId: user._id })
      .sort({ createdAt: -1 })
      .lean();
    return ok(list, "Brand payment history retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load payment history.", error.statusCode || 500);
  }
}
