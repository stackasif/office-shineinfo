import { ok, fail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Collaboration from "@/models/Collaboration";
import Creator from "@/models/Creator";
import Notification from "@/models/Notification";
import { ROLES, COLLABORATION_STATUS } from "@/constants";

export async function PATCH(request, context) {
  try {
    const user = await requireAuth(request);
    const { id } = await context.params;
    const body = await request.json();
    await connectDB();

    const collab = await Collaboration.findById(id);
    if (!collab) return fail("Collaboration not found.", 404);

    if (user.role === ROLES.BRAND && String(collab.brandUserId) !== String(user._id)) {
      return fail("Forbidden.", 403);
    }

    if (user.role === ROLES.CREATOR) {
      const creator = await Creator.findOne({ userId: user._id }).lean();
      if (!creator || String(collab.creatorId) !== String(creator._id)) {
        return fail("Forbidden.", 403);
      }
    }

    if (body.status) collab.status = body.status;
    if (body.submittedContentUrl !== undefined) {
      collab.submittedContentUrl = body.submittedContentUrl;
    }
    if (body.revisionNotes !== undefined) {
      collab.revisionNotes = body.revisionNotes;
    }
    if (body.status === COLLABORATION_STATUS.COMPLETED) {
      collab.completedAt = new Date();
    }

    await collab.save();

    if (body.status === COLLABORATION_STATUS.DELIVERABLES_SUBMITTED) {
      await Notification.create({
        recipientUserId: collab.brandUserId,
        title: "Deliverables Submitted",
        message: `${collab.creatorName} submitted deliverables for "${collab.title}".`,
        type: "collaboration",
        relatedEntityId: String(collab._id),
      });
    }

    return ok(collab, "Collaboration updated.");
  } catch (error) {
    return fail(error.message || "Failed to update collaboration.", error.statusCode || 500);
  }
}
