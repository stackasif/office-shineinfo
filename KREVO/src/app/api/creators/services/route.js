import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Creator from "@/models/Creator";
import CreatorService from "@/models/CreatorService";
import { ROLES } from "@/constants";

export async function GET(request) {
  try {
    const user = await requireRole(request, [ROLES.CREATOR]);
    await connectDB();
    const creator = await Creator.findOne({ userId: user._id }).lean();
    if (!creator) return ok([], "No creator profile found.");

    const services = await CreatorService.find({ creatorId: creator._id }).lean();
    return ok(services, "Services retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load services.", error.statusCode || 500);
  }
}

export async function POST(request) {
  try {
    const user = await requireRole(request, [ROLES.CREATOR]);
    const body = await request.json();
    await connectDB();

    const creator = await Creator.findOne({ userId: user._id }).lean();
    if (!creator) return fail("Creator profile not found.", 404);

    if (!body.name || body.minPrice === undefined) {
      return fail("Service name and price are required.", 400);
    }

    await CreatorService.create({
      creatorId: creator._id,
      name: body.name,
      description: body.description || "",
      minPrice: Number(body.minPrice),
      maxPrice: Number(body.maxPrice || body.minPrice),
      unit: body.unit || "per video",
    });

    const services = await CreatorService.find({ creatorId: creator._id }).lean();
    return ok(services, "Service added.", 201);
  } catch (error) {
    return fail(error.message || "Failed to add service.", error.statusCode || 500);
  }
}

export async function DELETE(request) {
  try {
    const user = await requireRole(request, [ROLES.CREATOR]);
    const { searchParams } = new URL(request.url);
    const serviceId = searchParams.get("serviceId");
    await connectDB();

    const creator = await Creator.findOne({ userId: user._id }).lean();
    if (!creator) return fail("Creator profile not found.", 404);

    await CreatorService.deleteOne({ _id: serviceId, creatorId: creator._id });
    const services = await CreatorService.find({ creatorId: creator._id }).lean();
    return ok(services, "Service deleted.");
  } catch (error) {
    return fail(error.message || "Failed to delete service.", error.statusCode || 500);
  }
}
