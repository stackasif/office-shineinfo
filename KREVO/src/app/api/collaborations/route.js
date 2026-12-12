import { ok, fail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Collaboration from "@/models/Collaboration";
import Creator from "@/models/Creator";
import { ROLES } from "@/constants";

export async function GET(request) {
  try {
    const user = await requireAuth(request);
    await connectDB();

    if (user.role === ROLES.ADMIN) {
      const list = await Collaboration.find({}).sort({ createdAt: -1 }).lean();
      return ok(list, "All collaborations retrieved.");
    }

    if (user.role === ROLES.CREATOR) {
      const creator = await Creator.findOne({ userId: user._id }).lean();
      if (!creator) return ok([], "No creator profile found.");
      const list = await Collaboration.find({ creatorId: creator._id })
        .sort({ createdAt: -1 })
        .lean();
      return ok(list, "Creator collaborations retrieved.");
    }

    const list = await Collaboration.find({ brandUserId: user._id })
      .sort({ createdAt: -1 })
      .lean();
    return ok(list, "Brand collaborations retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load collaborations.", error.statusCode || 500);
  }
}
