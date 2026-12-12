import { ok, fail } from "@/lib/api-response";
import { connectDB } from "@/lib/mongodb";
import { verifyFirebaseToken } from "@/lib/firebase-admin";
import User from "@/models/User";
import Brand from "@/models/Brand";
import Creator from "@/models/Creator";
import Notification from "@/models/Notification";
import { ROLES } from "@/constants";

export async function POST(request) {
  try {
    const authHeader = request.headers.get("authorization") || "";
    if (!authHeader.startsWith("Bearer ")) {
      return fail("Authorization token is required.", 401);
    }

    const token = authHeader.slice(7).trim();
    const decoded = await verifyFirebaseToken(token);

    const body = await request.json();
    const { name, email, role, businessName, businessCategory, creatorUsername } = body;

    // Never allow self-registration as admin
    const safeRole = role === ROLES.CREATOR ? ROLES.CREATOR : ROLES.BRAND;

    await connectDB();

    let user = await User.findOne({ firebaseUid: decoded.uid });
    if (user) {
      return ok({ user }, "User already registered.");
    }

    user = await User.create({
      firebaseUid: decoded.uid,
      email: (email || decoded.email || "").toLowerCase(),
      name: name || decoded.name || "",
      role: safeRole,
    });

    let brand = null;
    let creator = null;

    if (safeRole === ROLES.BRAND) {
      brand = await Brand.create({
        userId: user._id,
        brandName: businessName || name || "My Brand",
        businessName: businessName || name || "",
        category: businessCategory || "",
        contactPerson: name || "",
        email: user.email,
      });
    } else if (safeRole === ROLES.CREATOR) {
      const baseSlug = (name || user.email.split("@")[0])
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      const uniqueSlug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;

      creator = await Creator.create({
        userId: user._id,
        slug: uniqueSlug,
        name: name || "New Creator",
        username: creatorUsername || `@${uniqueSlug}`,
        category: businessCategory || "Beauty & Skincare",
        profileSource: "self",
      });
    }

    await Notification.create({
      recipientUserId: user._id,
      title: "Welcome to KREVO!",
      message:
        safeRole === ROLES.CREATOR
          ? "Complete your profile, portfolio, and services to start receiving brand requests."
          : "Explore verified UGC creators and submit your first campaign request.",
      type: "welcome",
    });

    return ok({ user, brand, creator }, "Registration successful.", 201);
  } catch (error) {
    return fail(error.message || "Registration failed.", 500);
  }
}
