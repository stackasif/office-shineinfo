import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Announcement from "@/models/Announcement";
import { ROLES } from "@/constants";

export async function GET() {
  try {
    await connectDB();
    const list = await Announcement.find({ isActive: true }).sort({ createdAt: -1 }).lean();
    return ok(list, "Announcements retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load announcements.", 500);
  }
}

export async function POST(request) {
  try {
    await requireRole(request, [ROLES.ADMIN]);
    const body = await request.json();
    await connectDB();

    const doc = await Announcement.create({
      title: body.title,
      body: body.body,
      audience: body.audience || "all",
    });
    return ok(doc, "Announcement published.", 201);
  } catch (error) {
    return fail(error.message || "Failed to publish announcement.", error.statusCode || 500);
  }
}
