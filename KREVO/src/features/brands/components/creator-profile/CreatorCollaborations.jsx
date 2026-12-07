
const demoCollaborations = {
  fashion: [
    {
      brand: "Urban Threads",
      category: "Fashion & Apparel",
      campaign: "Summer Collection Launch",
      description: "Created fashion reels and styling content for a seasonal collection.",
      deliverables: ["2 Reels", "3 Stories"],
      views: "42.5K",
      engagement: "5.8%",
    },
    {
      brand: "Style Avenue",
      category: "Fashion",
      campaign: "Everyday Essentials",
      description: "Showcased everyday outfits and styling combinations.",
      deliverables: ["1 Reel", "4 Stories"],
      views: "31.2K",
      engagement: "4.9%",
    },
    {
      brand: "The Wardrobe Co.",
      category: "Lifestyle",
      campaign: "New Season Campaign",
      description: "Produced lifestyle and product showcase content.",
      deliverables: ["2 Reels", "2 Photos"],
      views: "28.7K",
      engagement: "5.2%",
    },
  ],

  beauty: [
    {
      brand: "Glow Theory",
      category: "Beauty & Skincare",
      campaign: "Daily Skincare Routine",
      description: "Created skincare demonstration and product review content.",
      deliverables: ["2 Reels", "3 Stories"],
      views: "56.8K",
      engagement: "6.4%",
    },
    {
      brand: "Pure Radiance",
      category: "Beauty",
      campaign: "Glow Up Campaign",
      description: "Showcased beauty products through creative tutorials.",
      deliverables: ["1 Reel", "2 Stories"],
      views: "38.4K",
      engagement: "5.7%",
    },
    {
      brand: "Blush Studio",
      category: "Cosmetics",
      campaign: "Everyday Makeup Edit",
      description: "Created makeup tutorials and product-focused content.",
      deliverables: ["2 Reels", "2 Photos"],
      views: "44.6K",
      engagement: "6.1%",
    },
  ],

  food: [
    {
      brand: "Bite Street",
      category: "Food & Beverages",
      campaign: "Food Discovery Series",
      description: "Created food review reels and restaurant showcase content.",
      deliverables: ["2 Reels", "3 Stories"],
      views: "63.2K",
      engagement: "7.2%",
    },
    {
      brand: "Daily Brew",
      category: "Cafe & Beverages",
      campaign: "Coffee Moments",
      description: "Showcased cafe experiences and beverage products.",
      deliverables: ["1 Reel", "3 Stories"],
      views: "35.7K",
      engagement: "5.6%",
    },
    {
      brand: "Fresh Table",
      category: "Food",
      campaign: "Fresh Flavours Campaign",
      description: "Produced creative food photography and recipe videos.",
      deliverables: ["2 Reels", "2 Photos"],
      views: "48.9K",
      engagement: "6.8%",
    },
  ],

  fitness: [
    {
      brand: "Active Core",
      category: "Fitness & Sports",
      campaign: "Fitness Transformation",
      description: "Created workout demonstrations and fitness lifestyle content.",
      deliverables: ["2 Reels", "3 Stories"],
      views: "51.4K",
      engagement: "6.9%",
    },
    {
      brand: "Fit Fuel",
      category: "Nutrition",
      campaign: "Healthy Living Campaign",
      description: "Showcased nutrition products and healthy lifestyle routines.",
      deliverables: ["1 Reel", "4 Stories"],
      views: "39.8K",
      engagement: "5.8%",
    },
    {
      brand: "Motion Wear",
      category: "Sportswear",
      campaign: "Performance Collection",
      description: "Created sportswear product demonstrations.",
      deliverables: ["2 Reels", "2 Photos"],
      views: "46.3K",
      engagement: "6.2%",
    },
  ],

  travel: [
    {
      brand: "Wander Stay",
      category: "Travel & Hospitality",
      campaign: "Weekend Getaway",
      description: "Created destination reels and hotel experience content.",
      deliverables: ["2 Reels", "3 Stories"],
      views: "72.6K",
      engagement: "7.5%",
    },
    {
      brand: "Explore More",
      category: "Travel",
      campaign: "Hidden Destinations",
      description: "Showcased travel destinations through visual storytelling.",
      deliverables: ["1 Reel", "4 Stories"],
      views: "58.3K",
      engagement: "6.7%",
    },
    {
      brand: "Stay Collective",
      category: "Hospitality",
      campaign: "Luxury Stay Experience",
      description: "Produced hotel photography and experience-based reels.",
      deliverables: ["2 Reels", "2 Photos"],
      views: "49.2K",
      engagement: "5.9%",
    },
  ],

  lifestyle: [
    {
      brand: "Living Space",
      category: "Home & Lifestyle",
      campaign: "Everyday Living",
      description: "Created lifestyle content featuring home and everyday products.",
      deliverables: ["2 Reels", "3 Stories"],
      views: "41.7K",
      engagement: "5.9%",
    },
    {
      brand: "Daily Edit",
      category: "Lifestyle",
      campaign: "A Day in My Life",
      description: "Produced relatable lifestyle videos and product showcases.",
      deliverables: ["1 Reel", "3 Stories"],
      views: "34.5K",
      engagement: "5.4%",
    },
    {
      brand: "Home Aura",
      category: "Home Decor",
      campaign: "Space Makeover",
      description: "Showcased home styling ideas and interior products.",
      deliverables: ["2 Reels", "2 Photos"],
      views: "29.8K",
      engagement: "5.1%",
    },
  ],

  technology: [
    {
      brand: "Tech Orbit",
      category: "Electronics & Gadgets",
      campaign: "Smart Gadgets Review",
      description: "Created product demonstrations and technology reviews.",
      deliverables: ["2 Reels", "3 Stories"],
      views: "67.3K",
      engagement: "6.3%",
    },
    {
      brand: "Next Device",
      category: "Technology",
      campaign: "Everyday Tech",
      description: "Showcased useful gadgets and product features.",
      deliverables: ["1 Reel", "3 Stories"],
      views: "45.2K",
      engagement: "5.7%",
    },
    {
      brand: "Digital Nest",
      category: "Electronics",
      campaign: "Tech Essentials",
      description: "Produced short-form technology and product content.",
      deliverables: ["2 Reels", "2 Photos"],
      views: "38.6K",
      engagement: "5.2%",
    },
  ],
};

const defaultCollaborations = demoCollaborations.lifestyle;

function getCategoryKey(category = "") {
  const value = category.toLowerCase();

  if (value.includes("beauty") || value.includes("skin")) return "beauty";
  if (value.includes("fashion") || value.includes("jewellery") || value.includes("apparel")) return "fashion";
  if (value.includes("food") || value.includes("beverage")) return "food";
  if (value.includes("fitness") || value.includes("sport") || value.includes("health")) return "fitness";
  if (value.includes("travel") || value.includes("hospitality")) return "travel";
  if (value.includes("tech") || value.includes("electronic") || value.includes("gadget")) return "technology";

  return "lifestyle";
}

function getCreatorCollaborations(creator) {
  const categoryKey = getCategoryKey(creator.category);
  const demoData = demoCollaborations[categoryKey] || defaultCollaborations;

  // Different creators get different demo brand combinations.
  const seed = (creator.slug || creator.id || creator.name || "creator")
    .split("")
    .reduce((total, char) => total + char.charCodeAt(0), 0);

  return demoData.map((item, index) => ({
    ...item,
    id: `${creator.slug || "creator"}-collab-${index}`,
  })).map((item, index, array) => array[(index + seed) % array.length]);
}

function CollaborationCard({ item }) {
  return (
    <div className="rounded-xl bg-[#E6E3D6] p-5 transition-transform duration-300 hover:-translate-y-1">
      {/* Brand Information */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DAD7CB] text-sm font-bold text-[#34322E]">
          {item.brand.slice(0, 2).toUpperCase()}
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-[#34322E]">
            {item.brand}
          </h3>
          <p className="mt-1 text-xs text-[#77746C]">
            {item.category}
          </p>
        </div>
      </div>

      {/* Campaign */}
      <div className="mt-5">
        <p className="text-[10px] font-medium uppercase tracking-wider text-[#99958B]">
          Campaign
        </p>
        <h4 className="mt-1 text-sm font-semibold text-[#34322E]">
          {item.campaign}
        </h4>
        <p className="mt-2 text-xs leading-5 text-[#77746C]">
          {item.description}
        </p>
      </div>

      {/* Deliverables */}
      <div className="mt-4">
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-[#99958B]">
          Content Delivered
        </p>

        <div className="flex flex-wrap gap-2">
          {item.deliverables.map((deliverable) => (
            <span
              key={deliverable}
              className="rounded-full border border-[#DAD7CB] px-3 py-1.5 text-[10px] font-medium text-[#555149]"
            >
              {deliverable}
            </span>
          ))}
        </div>
      </div>

      {/* Campaign Performance */}
      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#DAD7CB] pt-4">
        <div>
          <p className="text-[10px] text-[#77746C]">Campaign Views</p>
          <p className="mt-1 text-base font-semibold text-[#34322E]">
            {item.views}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-[#77746C]">Engagement</p>
          <p className="mt-1 text-base font-semibold text-[#34322E]">
            {item.engagement}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CreatorCollaborations({ creator }) {
  const realCollaborations = Array.isArray(creator.collaborations)
    ? creator.collaborations
    : [];

  const collaborations = realCollaborations.length > 0
    ? realCollaborations
    : getCreatorCollaborations(creator);

  return (
    <section className="mt-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-semibold">
            Previous Collaborations
          </h2>
          <p className="mt-1 text-xs text-[#77746C]">
            Brands this creator has previously worked with.
          </p>
        </div>

        <span className="w-fit rounded-full bg-[#E6E3D6] px-3 py-1.5 text-xs text-[#77746C]">
          {collaborations.length} Campaigns
        </span>
      </div>

      {/* Collaboration Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {collaborations.map((item, index) => (
          <CollaborationCard
            key={item.id || index}
            item={{
              ...item,
              brand: item.brand || "Brand Collaboration",
              category: item.category || "Brand Campaign",
              campaign: item.campaign || item.title || "Brand Campaign",
              description: item.description || "Created promotional content for this brand.",
              deliverables: item.deliverables || ["Instagram Reel", "Stories"],
              views: item.views || "—",
              engagement: item.engagement || "—",
            }}
          />
        ))}
      </div>

      {/* Demo Notice */}
      {realCollaborations.length === 0 && (
        <p className="mt-5 text-[10px] text-[#99958B]">
          Sample collaboration details and performance metrics for demonstration purposes only.
        </p>
      )}
    </section>
  );
}
