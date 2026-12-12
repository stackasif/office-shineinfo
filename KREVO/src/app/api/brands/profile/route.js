import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Brand from "@/models/Brand";
import { ROLES } from "@/constants";

export async function GET(request) {
  try {
    const user = await requireRole(request, [ROLES.BRAND, ROLES.ADMIN]);
    await connectDB();

    const brand = await Brand.findOne({ userId: user._id }).lean();
    return ok(brand, "Brand profile retrieved.");
  } catch (error) {
    return fail(error.message || "Unable to load brand profile.", error.statusCode || 500);
  }
}

export async function PATCH(request) {
  try {
    const user = await requireRole(request, [ROLES.BRAND]);
    const body = await request.json();
    await connectDB();

    const allowedFields = {
      brandName: body.businessName || body.brandName || "My Brand",
      businessName: body.businessName || "",
      category: body.businessCategory || body.category || "",
      contactPerson: body.personName || body.contactPerson || "",
      email: body.email || user.email,
      phone: body.phone || "",
      website: body.website || "",
      instagram: body.instagram || "",
      location: body.location || "",
      companySize: body.companySize || "",
      description: body.description || "",
      logoUrl: body.profileImage || body.logoUrl || "",
    };

    const brand = await Brand.findOneAndUpdate(
      { userId: user._id },
      { $set: allowedFields },
      { new: true, upsert: true }
    ).lean();

    return ok(brand, "Business profile updated successfully.");
  } catch (error) {
    return fail(error.message || "Unable to update business profile.", error.statusCode || 500);
  }
}
