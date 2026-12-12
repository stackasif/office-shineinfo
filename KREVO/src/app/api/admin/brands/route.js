import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Brand from "@/models/Brand";
import { ROLES } from "@/constants";

export async function GET(request) {
  try {
    await requireRole(request, [ROLES.ADMIN]);
    await connectDB();
    const brands = await Brand.find({}).sort({ createdAt: -1 }).lean();
    return ok(brands, "Brands retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load brands.", error.statusCode || 500);
  }
}

export async function PATCH(request) {
  try {
    await requireRole(request, [ROLES.ADMIN]);
    const body = await request.json();
    await connectDB();

    const brand = await Brand.findByIdAndUpdate(
      body.id,
      { $set: { accountStatus: body.accountStatus, verificationStatus: body.verificationStatus } },
      { new: true }
    ).lean();
    return ok(brand, "Brand updated.");
  } catch (error) {
    return fail(error.message || "Failed to update brand.", error.statusCode || 500);
  }
}
