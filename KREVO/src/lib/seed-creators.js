import { connectDB } from "@/lib/mongodb";
import Creator from "@/models/Creator";
import CreatorService from "@/models/CreatorService";
import Category from "@/models/Category";
import { creators as demoCreators } from "@/features/creators/data/creatorsData";
import { creatorServices as defaultServices } from "@/features/creators/data/creatorServices";
import { adminCreatorsData } from "@/features/admin/data/creators/adminCreatorsData";
import { CREATOR_CATEGORIES, ACCOUNT_STATUS, VERIFICATION_STATUS } from "@/constants";

export async function seedDatabase() {
  await connectDB();

  // 1. Seed Categories
  for (const name of CREATOR_CATEGORIES) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    await Category.updateOne(
      { slug },
      { $setOnInsert: { name, slug, isActive: true } },
      { upsert: true }
    );
  }

  // 2. Seed 32 Demo Creators
  let createdCount = 0;
  for (const item of demoCreators) {
    const existing = await Creator.findOne({ slug: item.slug });
    if (existing) continue;

    const adminInfo = adminCreatorsData[item.id] || {};

    const creator = await Creator.create({
      externalId: item.id,
      slug: item.slug,
      name: item.name,
      username: item.username,
      bio: item.bio || "",
      image: item.image || "",
      category: item.category || "Beauty & Skincare",
      platform: item.platform || "Instagram",
      location: item.location || "",
      languages: item.languages || ["Hindi", "English"],
      followers: item.followers || 0,
      followersDisplay: item.followersDisplay || `${item.followers || 0}K`,
      projects: item.projects || 0,
      price: item.price || 0,
      engagementRate: item.engagementRate || "",
      avgReelViews: item.avgReelViews || "",
      rateCard: item.rateCard || {},
      accountStatus: adminInfo.accountStatus || ACCOUNT_STATUS.ACTIVE,
      verificationStatus: adminInfo.verificationStatus || VERIFICATION_STATUS.VERIFIED,
      kycStatus: adminInfo.kycStatus || "Pending",
      adminNotes: adminInfo.adminNotes || "",
      profileSource: "seed",
    });

    // Seed default services for each creator
    const serviceDocs = defaultServices.map((svc) => ({
      creatorId: creator._id,
      name: svc.name,
      description: svc.description,
      minPrice: svc.minPrice,
      maxPrice: svc.maxPrice,
      unit: svc.unit,
      isActive: true,
    }));

    await CreatorService.insertMany(serviceDocs);
    createdCount += 1;
  }

  return {
    totalDemoCreators: demoCreators.length,
    newlyCreatedCreators: createdCount,
    categoriesCount: CREATOR_CATEGORIES.length,
  };
}
