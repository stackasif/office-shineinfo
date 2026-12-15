import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Creator from "@/models/Creator";
import { ROLES } from "@/constants";

export async function GET(request) {
  try {
    const user = await requireRole(request, [ROLES.CREATOR, ROLES.ADMIN]);
    await connectDB();

    const creator = await Creator.findOne({ userId: user._id }).lean();
    return ok(creator, "Creator profile retrieved.");
  } catch (error) {
    return fail(error.message || "Unable to fetch creator profile.", error.statusCode || 500);
  }
}

export async function PATCH(request) {
  try {
    const user = await requireRole(request, [ROLES.CREATOR]);
    const body = await request.json();
    await connectDB();

    const updates = {
      name: body.name,
      username: body.username,
      bio: body.bio,
      category: body.category,
      location: body.location,
      languages: Array.isArray(body.languages) ? body.languages : [],
      instagramUrl: body.instagramUrl || "",
      image: body.image || "",
      accountStatus: "Active",
    };

    if (body.price !== undefined) updates.price = Number(body.price) || 0;
    if (body.followers !== undefined) {
      updates.followers = Number(body.followers) || 0;
      updates.followersDisplay = `${updates.followers}K`;
    }

    const creator = await Creator.findOneAndUpdate(
      { userId: user._id },
      { $set: updates },
      { new: true }
    ).lean();

    if (!creator) {
      return fail("Creator profile not found.", 404);
    }

    return ok(creator, "Creator profile updated.");
  } catch (error) {
    return fail(error.message || "Failed to update creator profile.", error.statusCode || 500);
  }
}
