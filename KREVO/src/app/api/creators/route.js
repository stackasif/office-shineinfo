import { ok, fail } from "@/lib/api-response";
import { connectDB } from "@/lib/mongodb";
import Creator from "@/models/Creator";
import { ACCOUNT_STATUS } from "@/constants";

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);

    const search = (searchParams.get("search") || "").trim();
    const category = searchParams.get("category") || "";
    const platform = searchParams.get("platform") || "";
    const location = searchParams.get("location") || "";
    const page = Math.max(1, Number(searchParams.get("page") || 1));
    const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") || 12)));

    const filter = { accountStatus: ACCOUNT_STATUS.ACTIVE };

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { username: { $regex: search, $options: "i" } },
      ];
    }
    if (category && category !== "all" && category !== "All") {
      filter.category = category;
    }
    if (platform && platform !== "all" && platform !== "All") {
      filter.platform = platform;
    }
    if (location && location !== "all" && location !== "All") {
      filter.location = location;
    }

    const total = await Creator.countDocuments(filter);
    const creators = await Creator.find(filter)
      .sort({ isFeatured: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    return ok(creators, "Creators retrieved successfully.", 200);
  } catch (error) {
    return fail(error.message || "Failed to fetch creators.", 500);
  }
}
