import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Category from "@/models/Category";
import { ROLES } from "@/constants";

export async function GET() {
  try {
    await connectDB();
    const categories = await Category.find({ isActive: true }).sort({ name: 1 }).lean();
    return ok(categories, "Categories retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load categories.", 500);
  }
}

export async function POST(request) {
  try {
    await requireRole(request, [ROLES.ADMIN]);
    const body = await request.json();
    await connectDB();

    if (!body.name) return fail("Category name is required.", 400);
    const slug = body.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    const category = await Category.create({ name: body.name.trim(), slug });
    return ok(category, "Category created.", 201);
  } catch (error) {
    return fail(error.message || "Failed to create category.", error.statusCode || 500);
  }
}

export async function DELETE(request) {
  try {
    await requireRole(request, [ROLES.ADMIN]);
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    await connectDB();

    await Category.findByIdAndDelete(id);
    return ok(null, "Category deleted.");
  } catch (error) {
    return fail(error.message || "Failed to delete category.", error.statusCode || 500);
  }
}
