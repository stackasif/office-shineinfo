import { ok, fail } from "@/lib/api-response";
import { requireAuth, requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import VerificationRequest from "@/models/VerificationRequest";
import Creator from "@/models/Creator";
import Brand from "@/models/Brand";
import Notification from "@/models/Notification";
import { ROLES, VERIFICATION_STATUS } from "@/constants";

export async function GET(request) {
  try {
    await requireRole(request, [ROLES.ADMIN]);
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    await connectDB();

    const filter = type ? { type } : {};
    const list = await VerificationRequest.find(filter).sort({ createdAt: -1 }).lean();
    return ok(list, "Verification requests retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load verifications.", error.statusCode || 500);
  }
}

export async function POST(request) {
  try {
    const user = await requireAuth(request);
    const body = await request.json();
    await connectDB();

    const type = user.role === ROLES.CREATOR ? "creator" : "brand";
    const doc = await VerificationRequest.create({
      userId: user._id,
      type,
      applicantName: user.name || user.email,
      instagramUrl: body.instagramUrl || "",
      website: body.website || "",
      notes: body.notes || "",
      status: VERIFICATION_STATUS.PENDING,
    });

    if (type === "creator") {
      await Creator.updateOne(
        { userId: user._id },
        { $set: { verificationStatus: VERIFICATION_STATUS.PENDING } }
      );
    } else {
      await Brand.updateOne(
        { userId: user._id },
        { $set: { verificationStatus: VERIFICATION_STATUS.PENDING } }
      );
    }

    return ok(doc, "Verification request submitted.", 201);
  } catch (error) {
    return fail(error.message || "Failed to submit verification.", error.statusCode || 500);
  }
}

export async function PATCH(request) {
  try {
    const adminUser = await requireRole(request, [ROLES.ADMIN]);
    const body = await request.json();
    await connectDB();

    const doc = await VerificationRequest.findByIdAndUpdate(
      body.id,
      { $set: { status: body.status, reviewedBy: adminUser._id } },
      { new: true }
    );

    if (!doc) return fail("Verification request not found.", 404);

    if (doc.type === "creator") {
      await Creator.updateOne(
        { userId: doc.userId },
        { $set: { verificationStatus: doc.status } }
      );
    } else {
      await Brand.updateOne(
        { userId: doc.userId },
        { $set: { verificationStatus: doc.status } }
      );
    }

    await Notification.create({
      recipientUserId: doc.userId,
      title: `Verification ${doc.status}`,
      message: `Your ${doc.type} verification status has been updated to ${doc.status}.`,
      type: "verification",
    });

    return ok(doc, `Verification marked as ${doc.status}.`);
  } catch (error) {
    return fail(error.message || "Failed to update verification.", error.statusCode || 500);
  }
}
