import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import HomepageContent from "@/models/HomepageContent";
import { ROLES } from "@/constants";

export async function GET() {
  try {
    await connectDB();
    const content = await HomepageContent.findOne({ key: "main" }).lean();
    return ok(content, "Homepage content retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load homepage content.", 500);
  }
}

export async function PATCH(request) {
  try {
    await requireRole(request, [ROLES.ADMIN]);
    const body = await request.json();
    await connectDB();

    const content = await HomepageContent.findOneAndUpdate(
      { key: "main" },
      {
        $set: {
          heroTitle: body.heroTitle,
          heroSubtitle: body.heroSubtitle,
          announcementBanner: body.announcementBanner || "",
        },
      },
      { new: true, upsert: true }
    ).lean();

    return ok(content, "Homepage content updated.");
  } catch (error) {
    return fail(error.message || "Failed to update homepage content.", error.statusCode || 500);
  }
}
