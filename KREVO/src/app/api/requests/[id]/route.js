import mongoose from "mongoose";
import { ok, fail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import CampaignRequest from "@/models/CampaignRequest";
import Collaboration from "@/models/Collaboration";
import Creator from "@/models/Creator";
import Notification from "@/models/Notification";
import AuditLog from "@/models/AuditLog";
import { ROLES, REQUEST_STATUS, COLLABORATION_STATUS } from "@/constants";

export async function GET(request, context) {
  try {
    const user = await requireAuth(request);
    const { id } = await context.params;
    await connectDB();

    const query = mongoose.Types.ObjectId.isValid(id)
      ? { _id: id }
      : { requestCode: id };

    const reqDoc = await CampaignRequest.findOne(query)
      .select(user.role === ROLES.ADMIN ? "+adminNotes" : "-adminNotes")
      .lean();

    if (!reqDoc) return fail("Request not found.", 404);

    if (
      user.role === ROLES.BRAND &&
      String(reqDoc.brandUserId) !== String(user._id)
    ) {
      return fail("Forbidden.", 403);
    }

    return ok(reqDoc, "Request retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load request.", error.statusCode || 500);
  }
}

export async function PATCH(request, context) {
  try {
    const user = await requireAuth(request);
    const { id } = await context.params;
    const body = await request.json();
    await connectDB();

    const query = mongoose.Types.ObjectId.isValid(id)
      ? { _id: id }
      : { requestCode: id };
    const reqDoc = await CampaignRequest.findOne(query);
    if (!reqDoc) return fail("Request not found.", 404);

    // Creator accept/reject flow -> converts to Collaboration on accept
    if (user.role === ROLES.CREATOR) {
      const creator = await Creator.findOne({ userId: user._id }).lean();
      if (!creator || String(reqDoc.creatorId) !== String(creator._id)) {
        return fail("Forbidden.", 403);
      }

      if (body.creatorAction === "accept") {
        reqDoc.status = REQUEST_STATUS.CONVERTED_TO_COLLABORATION;
        await reqDoc.save();

        const existingCollab = await Collaboration.findOne({
          campaignRequestId: reqDoc._id,
        });

        if (!existingCollab) {
          await Collaboration.create({
            campaignRequestId: reqDoc._id,
            brandUserId: reqDoc.brandUserId,
            brandName: reqDoc.brandName,
            creatorId: reqDoc.creatorId,
            creatorName: reqDoc.creatorName,
            title: reqDoc.campaignTitle,
            deliverables: reqDoc.deliverables || reqDoc.selectedService?.name || "",
            budget: reqDoc.budget || reqDoc.selectedService?.minPrice || 0,
            deadline: reqDoc.requestedDeadline,
            status: COLLABORATION_STATUS.ACTIVE,
          });
        }

        await Notification.create({
          recipientUserId: reqDoc.brandUserId,
          title: "Collaboration Confirmed!",
          message: `${reqDoc.creatorName} accepted your campaign "${reqDoc.campaignTitle}".`,
          type: "collaboration",
          relatedEntityId: String(reqDoc._id),
        });

        return ok(reqDoc, "Request accepted and collaboration created.");
      }

      if (body.creatorAction === "reject") {
        reqDoc.status = REQUEST_STATUS.REJECTED;
        reqDoc.rejectionReason = body.rejectionReason || "Declined by creator";
        await reqDoc.save();

        await Notification.create({
          recipientUserId: reqDoc.brandUserId,
          title: "Request Declined",
          message: `${reqDoc.creatorName} declined the request "${reqDoc.campaignTitle}".`,
          type: "request",
        });

        return ok(reqDoc, "Request declined.");
      }

      return fail("Invalid creator action.", 400);
    }

    // Admin review / coordination flow
    if (user.role === ROLES.ADMIN) {
      if (body.status) reqDoc.status = body.status;
      if (body.adminNotes !== undefined) reqDoc.adminNotes = body.adminNotes;
      if (body.rejectionReason !== undefined) reqDoc.rejectionReason = body.rejectionReason;
      await reqDoc.save();

      await AuditLog.create({
        actorUserId: user._id,
        action: "Updated Campaign Request",
        details: `${reqDoc.requestCode} status set to ${reqDoc.status}`,
        entityType: "CampaignRequest",
        entityId: String(reqDoc._id),
      });

      // Notify creator when request is sent for creator response
      if (reqDoc.status === REQUEST_STATUS.AWAITING_CREATOR_RESPONSE) {
        const creator = await Creator.findById(reqDoc.creatorId).lean();
        if (creator?.userId) {
          await Notification.create({
            recipientUserId: creator.userId,
            title: "New Collaboration Request",
            message: `You have a new campaign request from ${reqDoc.brandName}: "${reqDoc.campaignTitle}".`,
            type: "request",
            relatedEntityId: String(reqDoc._id),
          });
        }
      }

      return ok(reqDoc, "Campaign request updated by Admin.");
    }

    return fail("Forbidden.", 403);
  } catch (error) {
    return fail(error.message || "Failed to update request.", error.statusCode || 500);
  }
}
