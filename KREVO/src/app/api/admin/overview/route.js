import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Brand from "@/models/Brand";
import Creator from "@/models/Creator";
import CampaignRequest from "@/models/CampaignRequest";
import Collaboration from "@/models/Collaboration";
import { ROLES } from "@/constants";

export async function GET(request) {
  try {
    await requireRole(request, [ROLES.ADMIN]);
    await connectDB();

    const [totalBrands, totalCreators, totalRequests, totalCollaborations] =
      await Promise.all([
        Brand.countDocuments({}),
        Creator.countDocuments({}),
        CampaignRequest.countDocuments({}),
        Collaboration.countDocuments({}),
      ]);

    return ok(
      {
        totalBrands,
        totalCreators,
        totalRequests,
        totalCollaborations,
      },
      "Admin overview retrieved."
    );
  } catch (error) {
    return fail(error.message || "Failed to load overview.", error.statusCode || 500);
  }
}
