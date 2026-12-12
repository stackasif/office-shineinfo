import mongoose from "mongoose";
import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Creator from "@/models/Creator";
import AuditLog from "@/models/AuditLog";
import { ROLES } from "@/constants";

export async function GET(request, context) {
  try {
    await requireRole(request, [ROLES.ADMIN]);
    const { id } = await context.params;
    await connectDB();

    const query = mongoose.Types.ObjectId.isValid(id)
      ? { $or: [{ _id: id }, { externalId: id }, { slug: id }] }
      : { $or: [{ externalId: id }, { slug: id }] };

    const creator = await Creator.findOne(query)
      .select("+adminNotes +kycStatus")
      .lean();
    if (!creator) return fail("Creator not found.", 404);

    return ok(creator, "Admin creator details retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load creator.", error.statusCode || 500);
  }
}

export async function PATCH(request, context) {
  try {
    const adminUser = await requireRole(request, [ROLES.ADMIN]);
    const { id } = await context.params;
    const body = await request.json();
    await connectDB();

    const query = mongoose.Types.ObjectId.isValid(id)
      ? { $or: [{ _id: id }, { externalId: id }, { slug: id }] }
      : { $or: [{ externalId: id }, { slug: id }] };

    const updates = {};
    if (body.accountStatus !== undefined) updates.accountStatus = body.accountStatus;
    if (body.verificationStatus !== undefined) updates.verificationStatus = body.verificationStatus;
    if (body.kycStatus !== undefined) updates.kycStatus = body.kycStatus;
    if (body.adminNotes !== undefined) updates.adminNotes = body.adminNotes;
    if (body.isFeatured !== undefined) updates.isFeatured = Boolean(body.isFeatured);

    const creator = await Creator.findOneAndUpdate(
      query,
      { $set: updates },
      { new: true }
    )
      .select("+adminNotes +kycStatus")
      .lean();

    if (!creator) return fail("Creator not found.", 404);

    await AuditLog.create({
      actorUserId: adminUser._id,
      action: "Updated Creator Profile",
      details: `Updated ${creator.name} (${Object.keys(updates).join(", ")})`,
      entityType: "Creator",
      entityId: String(creator._id),
    });

    return ok(creator, "Creator updated by Admin.");
  } catch (error) {
    return fail(error.message || "Failed to update creator.", error.statusCode || 500);
  }
}
