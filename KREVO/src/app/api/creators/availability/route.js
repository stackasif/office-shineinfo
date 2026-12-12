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
    return ok(creator?.availability || {}, "Availability retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load availability.", error.statusCode || 500);
  }
}

export async function PATCH(request) {
  try {
    const user = await requireRole(request, [ROLES.CREATOR]);
    const body = await request.json();
    await connectDB();

    const creator = await Creator.findOneAndUpdate(
      { userId: user._id },
      {
        $set: {
          availability: {
            isAvailable: Boolean(body.isAvailable),
            weeklyCapacity: Number(body.weeklyCapacity || 3),
            turnaroundDays: Number(body.turnaroundDays || 5),
            notes: body.notes || "",
          },
        },
      },
      { new: true }
    ).lean();

    return ok(creator?.availability || {}, "Availability updated.");
  } catch (error) {
    return fail(error.message || "Failed to update availability.", error.statusCode || 500);
  }
}
