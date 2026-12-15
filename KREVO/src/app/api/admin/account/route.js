import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { ROLES } from "@/constants";

export async function PATCH(request) {
  try {
    const adminUser = await requireRole(request, [ROLES.ADMIN]);
    const body = await request.json();
    const newEmail = String(body.email || "").trim().toLowerCase();

    if (!newEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
      return fail("Please provide a valid email address.", 400);
    }

    await connectDB();

    const existing = await User.findOne({
      email: newEmail,
      _id: { $ne: adminUser._id },
    }).lean();

    if (existing) {
      return fail("Another account already uses this email.", 400);
    }

    const updated = await User.findByIdAndUpdate(
      adminUser._id,
      { $set: { email: newEmail } },
      { new: true }
    ).lean();

    return ok({ user: updated }, "Admin account email synced.");
  } catch (error) {
    return fail(error.message || "Unable to update admin account.", error.statusCode || 500);
  }
}
