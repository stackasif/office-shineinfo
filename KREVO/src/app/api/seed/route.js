import { ok, fail } from "@/lib/api-response";
import { seedDatabase } from "@/lib/seed-creators";

export async function POST(request) {
  try {
    const expectedSecret = process.env.DEV_SEED_SECRET || "krevo-dev-seed";
    const providedSecret = request.headers.get("x-seed-secret");

    if (
      process.env.NODE_ENV === "production" &&
      providedSecret !== expectedSecret
    ) {
      return fail("Seeding is disabled in production without valid seed secret.", 403);
    }

    const result = await seedDatabase();
    return ok(result, "Database seeded successfully.");
  } catch (error) {
    return fail(error.message || "Failed to seed database.", 500);
  }
}
