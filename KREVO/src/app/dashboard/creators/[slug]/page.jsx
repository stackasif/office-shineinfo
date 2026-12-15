import { notFound } from "next/navigation";
import { creators as demoCreators } from "../../../../features/creators/data/creatorsData";
import CreatorProfile from "../../../../features/brands/components/creator-profile/CreatorProfile";
import { connectDB } from "@/lib/mongodb";
import Creator from "@/models/Creator";
import CreatorService from "@/models/CreatorService";

export const dynamic = "force-dynamic";

export default async function CreatorProfilePage({ params }) {
  const { slug } = await params;

  let creator = null;

  try {
    await connectDB();
    const dbCreator = await Creator.findOne({ slug }).lean();

    if (dbCreator) {
      const dbServices = await CreatorService.find({
        creatorId: dbCreator._id,
        isActive: true,
      }).lean();

      creator = {
        ...dbCreator,
        _id: String(dbCreator._id),
        userId: dbCreator.userId ? String(dbCreator.userId) : null,
        id: dbCreator.externalId || String(dbCreator._id),
        href: `/dashboard/creators/${dbCreator.slug}`,
        followersDisplay:
          dbCreator.followersDisplay ||
          (dbCreator.followers ? `${dbCreator.followers}K` : "New"),
        image:
          dbCreator.image ||
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop",
        bio: dbCreator.bio || "UGC creator on KREVO.",
        services: dbServices.map((s) => ({
          ...s,
          _id: String(s._id),
          creatorId: String(s.creatorId),
          id: String(s._id),
        })),
      };
    }
  } catch (error) {
    console.error("Failed to fetch creator from MongoDB:", error.message);
  }

  // Fallback to static demo data if not found in MongoDB
  if (!creator) {
    creator = demoCreators.find((item) => item.slug === slug) || null;
  }

  if (!creator) {
    notFound();
  }

  return <CreatorProfile creator={creator} />;
}
