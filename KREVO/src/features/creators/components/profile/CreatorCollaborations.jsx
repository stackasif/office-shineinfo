
const demoCollaborations = {
  fashion: [
    {
      brand: "Urban Threads",
      campaign: "Summer Collection Launch",
      views: "42.5K",
      engagement: "5.8%",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
    },
    {
      brand: "Style Avenue",
      campaign: "Everyday Essentials",
      views: "31.2K",
      engagement: "4.9%",
      image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=900",
    },
    {
      brand: "The Wardrobe Co.",
      campaign: "New Season Campaign",
      views: "28.7K",
      engagement: "5.2%",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900",
    },
  ],

  beauty: [
    {
      brand: "Glow Theory",
      campaign: "Daily Skincare Routine",
      views: "56.8K",
      engagement: "6.4%",
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900",
    },
    {
      brand: "Pure Radiance",
      campaign: "Glow Up Campaign",
      views: "38.4K",
      engagement: "5.7%",
      image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=900",
    },
    {
      brand: "Blush Studio",
      campaign: "Everyday Makeup Edit",
      views: "44.6K",
      engagement: "6.1%",
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900",
    },
  ],

  food: [
    {
      brand: "Bite Street",
      campaign: "Food Discovery Series",
      views: "63.2K",
      engagement: "7.2%",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900",
    },
    {
      brand: "Daily Brew",
      campaign: "Coffee Moments",
      views: "35.7K",
      engagement: "5.6%",
      image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900",
    },
    {
      brand: "Fresh Table",
      campaign: "Fresh Flavours Campaign",
      views: "48.9K",
      engagement: "6.8%",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900",
    },
  ],

  fitness: [
    {
      brand: "Active Core",
      campaign: "Fitness Transformation",
      views: "51.4K",
      engagement: "6.9%",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900",
    },
    {
      brand: "Fit Fuel",
      campaign: "Healthy Living Campaign",
      views: "39.8K",
      engagement: "5.8%",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900",
    },
    {
      brand: "Motion Wear",
      campaign: "Performance Collection",
      views: "46.3K",
      engagement: "6.2%",
      image: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=900",
    },
  ],

  travel: [
    {
      brand: "Wander Stay",
      campaign: "Weekend Getaway",
      views: "72.6K",
      engagement: "7.5%",
      image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=900",
    },
    {
      brand: "Explore More",
      campaign: "Hidden Destinations",
      views: "58.3K",
      engagement: "6.7%",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    },
    {
      brand: "Stay Collective",
      campaign: "Luxury Stay Experience",
      views: "49.2K",
      engagement: "5.9%",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
    },
  ],

  lifestyle: [
    {
      brand: "Living Space",
      campaign: "Everyday Living",
      views: "41.7K",
      engagement: "5.9%",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
    },
    {
      brand: "Daily Edit",
      campaign: "A Day in My Life",
      views: "34.5K",
      engagement: "5.4%",
      image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=900",
    },
    {
      brand: "Home Aura",
      campaign: "Space Makeover",
      views: "29.8K",
      engagement: "5.1%",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
    },
  ],

  technology: [
    {
      brand: "Tech Orbit",
      campaign: "Smart Gadgets Review",
      views: "67.3K",
      engagement: "6.3%",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900",
    },
    {
      brand: "Next Device",
      campaign: "Everyday Tech",
      views: "45.2K",
      engagement: "5.7%",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900",
    },
    {
      brand: "Digital Nest",
      campaign: "Tech Essentials",
      views: "38.6K",
      engagement: "5.2%",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
    },
  ],
};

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
  const demoData = demoCollaborations[categoryKey] || demoCollaborations.lifestyle;

  const seed = (creator.slug || creator.id || creator.name || "creator")
    .split("")
    .reduce((total, char) => total + char.charCodeAt(0), 0);

  return demoData.map((item, index) => ({
    ...item,
    id: `${creator.slug || "creator"}-collab-${index}`,
  })).map((item, index, array) => array[(index + seed) % array.length]);
}

function CollaborationCard({ item }) {
  const initials = (item.brand || "Brand")
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="group overflow-hidden rounded-xl border border-[#DAD7CB] bg-[#E6E3D6] transition-all duration-300 hover:-translate-y-1 hover:border-[#BDB9AB]">

      {/* Campaign Image */}
      <div className="relative aspect-[16/9] overflow-hidden bg-[#DAD7CB]">
        {item.image ? (
          <img
            src={item.image}
            alt={`${item.brand} - ${item.campaign}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-2xl font-semibold text-[#77746C]">
            {initials}
          </div>
        )}
      </div>

      <div className="p-4">

        {/* Brand Name */}
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DAD7CB] text-xs font-semibold text-[#34322E]">
            {initials}
          </div>

          <h3 className="truncate text-sm font-semibold text-[#34322E]">
            {item.brand || "—"}
          </h3>
        </div>

        {/* Campaign Name */}
        <div className="mt-4">
          <p className="text-[10px] font-medium uppercase tracking-wider text-[#99958B]">
            Campaign
          </p>

          <h4 className="mt-1 text-sm font-medium text-[#34322E]">
            {item.campaign || item.title || "—"}
          </h4>
        </div>

        {/* Campaign Performance */}
        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#DAD7CB] pt-3">
          <div>
            <p className="text-[10px] text-[#77746C]">
              Campaign Views
            </p>

            <p className="mt-1 text-base font-semibold text-[#34322E]">
              {item.views || "—"}
            </p>
          </div>

          <div>
            <p className="text-[10px] text-[#77746C]">
              Engagement
            </p>

            <p className="mt-1 text-base font-semibold text-[#34322E]">
              {item.engagement || "—"}
            </p>
          </div>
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

      {/* Section Header */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[#34322E]">
            Past Brands
          </h2>

          <p className="mt-1 text-xs text-[#77746C]">
            Previous brand collaborations and campaign performance.
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-[#E6E3D6] px-3 py-1.5 text-xs text-[#77746C]">
          {collaborations.length} Brands
        </span>
      </div>

      {/* Brand Cards */}
      {collaborations.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {collaborations.map((item, index) => (
            <CollaborationCard
              key={item.id || index}
              item={item}
            />
          ))}
        </div>
      ) : (
        <p className="py-8 text-center text-sm text-[#77746C]">
          No previous brand collaborations available.
        </p>
      )}

      {/* Demo Notice */}
      {realCollaborations.length === 0 && (
        <p className="mt-5 text-[10px] text-[#99958B]">
          Sample collaboration details and performance metrics for demonstration purposes only.
        </p>
      )}

    </section>
  );
}
