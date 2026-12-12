import { ok, fail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import CampaignRequest from "@/models/CampaignRequest";
import Creator from "@/models/Creator";
import Brand from "@/models/Brand";
import Notification from "@/models/Notification";
import { ROLES, REQUEST_STATUS } from "@/constants";

function generateRequestCode() {
  const datePart = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `KRV-${datePart}-${randomPart}`;
}

export async function GET(request) {
  try {
    const user = await requireAuth(request);
    await connectDB();

    if (user.role === ROLES.ADMIN) {
      const requests = await CampaignRequest.find({})
        .select("+adminNotes")
        .sort({ createdAt: -1 })
        .lean();
      return ok(requests, "All campaign requests retrieved.");
    }

    if (user.role === ROLES.CREATOR) {
      const creator = await Creator.findOne({ userId: user._id }).lean();
      if (!creator) return ok([], "No creator profile found.");
      const requests = await CampaignRequest.find({ creatorId: creator._id })
        .sort({ createdAt: -1 })
        .lean();
      return ok(requests, "Creator requests retrieved.");
    }

    // Brand: only own requests
    const requests = await CampaignRequest.find({ brandUserId: user._id })
      .sort({ createdAt: -1 })
      .lean();
    return ok(requests, "Brand requests retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load requests.", error.statusCode || 500);
  }
}

export async function POST(request) {
  try {
    const user = await requireAuth(request);
    if (user.role !== ROLES.BRAND && user.role !== ROLES.ADMIN) {
      return fail("Only brands can submit campaign requests.", 403);
    }

    const body = await request.json();
    await connectDB();

    const creator = await Creator.findOne({
      $or: [
        ...(body.creatorId ? [{ _id: body.creatorId }] : []),
        { slug: body.creatorSlug || body.creator?.slug || "" },
      ],
    }).lean();

    if (!creator) {
      return fail("Target creator not found.", 404);
    }

    const brand = await Brand.findOne({ userId: user._id }).lean();

    const newRequest = await CampaignRequest.create({
      requestCode: generateRequestCode(),
      brandUserId: user._id,
      brandName: brand?.brandName || user.name || user.email,
      creatorId: creator._id,
      creatorName: creator.name,
      creatorSlug: creator.slug,
      selectedService: body.selectedService || { name: "UGC Video", minPrice: creator.price || 4500 },
      campaignTitle:
        body.campaignDetails?.campaignTitle ||
        body.campaignTitle ||
        `${creator.name} Campaign`,
      campaignBrief: body.campaignDetails?.campaignBrief || body.campaignBrief || "",
      deliverables: body.campaignDetails?.deliverables || body.deliverables || "",
      budget: Number(
        body.campaignDetails?.budget ||
          body.selectedService?.minPrice ||
          creator.price ||
          0
      ),
      requestedDeadline: body.campaignDetails?.deadline || null,
      status: REQUEST_STATUS.NEW,
    });

    await Notification.create({
      recipientUserId: user._id,
      title: "Campaign Request Submitted",
      message: `Your request (${newRequest.requestCode}) for ${creator.name} is now under review.`,
      type: "request",
      relatedEntityId: String(newRequest._id),
    });

    return ok(newRequest, "Campaign request submitted successfully.", 201);
  } catch (error) {
    return fail(error.message || "Failed to submit campaign request.", error.statusCode || 500);
  }
}
