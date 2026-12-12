import { ok, fail } from "@/lib/api-response";
import { requireAuth, requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Dispute from "@/models/Dispute";
import { ROLES } from "@/constants";

export async function GET(request) {
  try {
    await requireRole(request, [ROLES.ADMIN]);
    await connectDB();
    const list = await Dispute.find({}).sort({ createdAt: -1 }).lean();
    return ok(list, "Disputes retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load disputes.", error.statusCode || 500);
  }
}

export async function POST(request) {
  try {
    const user = await requireAuth(request);
    const body = await request.json();
    await connectDB();

    const doc = await Dispute.create({
      collaborationId: body.collaborationId || null,
      reportedByUserId: user._id,
      title: body.title,
      description: body.description,
    });
    return ok(doc, "Dispute submitted.", 201);
  } catch (error) {
    return fail(error.message || "Failed to submit dispute.", error.statusCode || 500);
  }
}

export async function PATCH(request) {
  try {
    await requireRole(request, [ROLES.ADMIN]);
    const body = await request.json();
    await connectDB();

    const doc = await Dispute.findByIdAndUpdate(
      body.id,
      { $set: { status: body.status } },
      { new: true }
    );
    return ok(doc, "Dispute updated.");
  } catch (error) {
    return fail(error.message || "Failed to update dispute.", error.statusCode || 500);
  }
}
