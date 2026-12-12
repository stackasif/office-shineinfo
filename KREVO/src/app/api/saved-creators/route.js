import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import SavedCreator from "@/models/SavedCreator";
import Creator from "@/models/Creator";
import { ROLES } from "@/constants";

export async function GET(request) {
  try {
    const user = await requireRole(request, [ROLES.BRAND]);
    await connectDB();

    const saved = await SavedCreator.find({ userId: user._id })
      .populate("creatorId")
      .lean();

    const creators = saved.map((s) => s.creatorId).filter(Boolean);
    return ok(creators, "Saved creators retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load saved creators.", error.statusCode || 500);
  }
}

export async function POST(request) {
  try {
    const user = await requireRole(request, [ROLES.BRAND]);
    const body = await request.json();
    await connectDB();

    const creator = await Creator.findOne({
      $or: [{ _id: body.creatorId || null }, { slug: body.creatorSlug || "" }],
    }).lean();

    if (!creator) {
      return fail("Creator not found.", 404);
    }

    await SavedCreator.updateOne(
      { userId: user._id, creatorId: creator._id },
      { $setOnInsert: { userId: user._id, creatorId: creator._id } },
      { upsert: true }
    );

    return ok({ slug: creator.slug }, "Creator saved.", 201);
  } catch (error) {
    return fail(error.message || "Failed to save creator.", error.statusCode || 500);
  }
}

export async function DELETE(request) {
  try {
    const user = await requireRole(request, [ROLES.BRAND]);
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");
    await connectDB();

    const creator = await Creator.findOne({ slug }).lean();
    if (creator) {
      await SavedCreator.deleteOne({ userId: user._id, creatorId: creator._id });
    }

    return ok({ slug }, "Creator removed from saved list.");
  } catch (error) {
    return fail(error.message || "Failed to remove saved creator.", error.statusCode || 500);
  }
}
