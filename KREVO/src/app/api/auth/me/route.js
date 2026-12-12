import { ok, fail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Brand from "@/models/Brand";
import Creator from "@/models/Creator";
import { ROLES } from "@/constants";

export async function GET(request) {
  try {
    const user = await requireAuth(request);
    await connectDB();

    let brand = null;
    let creator = null;

    if (user.role === ROLES.BRAND) {
      brand = await Brand.findOne({ userId: user._id }).lean();
    } else if (user.role === ROLES.CREATOR) {
      creator = await Creator.findOne({ userId: user._id }).lean();
    }

    return ok({ user, brand, creator }, "Authenticated user retrieved.");
  } catch (error) {
    return fail(error.message || "Unauthorized", error.statusCode || 401);
  }
}
