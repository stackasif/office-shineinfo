import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { ROLES } from "@/constants";

export async function PATCH(request) {
  try {
    const adminUser = await requireRole(request, [ROLES.ADMIN]);
    const body = await request.json();

    const updates = {};

    if (body.name !== undefined) {
      const trimmedName = String(body.name || "").trim();
      if (!trimmedName) {
        return fail("Name cannot be empty.", 400);
      }
      updates.name = trimmedName;
    }

    if (body.email !== undefined) {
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
      updates.email = newEmail;
    }

    if (Object.keys(updates).length === 0) {
      return fail("No fields to update.", 400);
    }

    await connectDB();
    const updated = await User.findByIdAndUpdate(
      adminUser._id,
      { $set: updates },
      { new: true }
    ).lean();

    return ok({ user: updated }, "Admin account updated.");
  } catch (error) {
    return fail(error.message || "Unable to update admin account.", error.statusCode || 500);
  }
}
