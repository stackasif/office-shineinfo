import mongoose from "mongoose";
import { ok, fail } from "@/lib/api-response";
import { connectDB } from "@/lib/mongodb";
import Creator from "@/models/Creator";
import CreatorService from "@/models/CreatorService";

export async function GET(_request, context) {
  try {
    const { id } = await context.params;
    await connectDB();

    const query = mongoose.Types.ObjectId.isValid(id)
      ? { $or: [{ _id: id }, { slug: id }, { externalId: id }] }
      : { $or: [{ slug: id }, { externalId: id }] };

    const creator = await Creator.findOne(query).lean();
    if (!creator) {
      return fail("Creator not found.", 404);
    }

    const services = await CreatorService.find({
      creatorId: creator._id,
      isActive: true,
    }).lean();

    return ok({ ...creator, services }, "Creator retrieved successfully.");
  } catch (error) {
    return fail(error.message || "Failed to fetch creator.", 500);
  }
}
