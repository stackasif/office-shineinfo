import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Creator from "@/models/Creator";
import { ROLES } from "@/constants";

export async function GET(request) {
  try {
    const user = await requireRole(request, [ROLES.CREATOR]);
    await connectDB();
    const creator = await Creator.findOne({ userId: user._id }).lean();
    return ok(creator?.portfolio || [], "Portfolio retrieved.");
  } catch (error) {
    return fail(error.message || "Unable to load portfolio.", error.statusCode || 500);
  }
}

export async function POST(request) {
  try {
    const user = await requireRole(request, [ROLES.CREATOR]);
    const body = await request.json();
    await connectDB();

    if (!body.url) {
      return fail("Media URL is required.", 400);
    }

    const creator = await Creator.findOneAndUpdate(
      { userId: user._id },
      {
        $push: {
          portfolio: {
            title: body.title || "Portfolio Sample",
            mediaType: body.mediaType === "video" ? "video" : "image",
            url: body.url,
          },
        },
      },
      { new: true }
    ).lean();

    return ok(creator?.portfolio || [], "Portfolio item added.", 201);
  } catch (error) {
    return fail(error.message || "Unable to add portfolio item.", error.statusCode || 500);
  }
}

export async function DELETE(request) {
  try {
    const user = await requireRole(request, [ROLES.CREATOR]);
    const { searchParams } = new URL(request.url);
    const itemId = searchParams.get("itemId");

    if (!itemId) {
      return fail("itemId is required.", 400);
    }

    await connectDB();
    const creator = await Creator.findOneAndUpdate(
      { userId: user._id },
      { $pull: { portfolio: { _id: itemId } } },
      { new: true }
    ).lean();

    return ok(creator?.portfolio || [], "Portfolio item deleted.");
  } catch (error) {
    return fail(error.message || "Unable to delete portfolio item.", error.statusCode || 500);
  }
}
