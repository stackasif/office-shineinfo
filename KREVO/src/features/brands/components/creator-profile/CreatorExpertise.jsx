
const demoExpertise = {
  Fashion: {
    specialties: ["Fashion Styling", "Outfit Ideas", "Streetwear", "Brand Shoots"],
    formats: ["Instagram Reels", "Lookbook", "Product Photography", "UGC Videos"],
    strengths: ["Creative Styling", "Product Presentation", "Visual Storytelling"],
  },
  Beauty: {
    specialties: ["Skincare", "Makeup Tutorials", "Beauty Reviews", "Haircare"],
    formats: ["Instagram Reels", "Tutorial Videos", "Product Reviews", "UGC Videos"],
    strengths: ["Product Demonstrations", "Authentic Reviews", "Beauty Storytelling"],
  },
  "Food & Beverages": {
    specialties: ["Food Reviews", "Recipe Videos", "Cafe Reviews", "Food Styling"],
    formats: ["Instagram Reels", "Food Photography", "Recipe Videos", "UGC Videos"],
    strengths: ["Food Presentation", "Creative Storytelling", "Product Promotion"],
  },
  Fitness: {
    specialties: ["Workout Routines", "Gym Training", "Nutrition", "Healthy Lifestyle"],
    formats: ["Workout Reels", "Tutorial Videos", "Lifestyle Photography", "UGC Videos"],
    strengths: ["Educational Content", "Product Demonstrations", "Audience Engagement"],
  },
  Travel: {
    specialties: ["Travel Vlogging", "Destination Guides", "Hotel Reviews", "Adventure"],
    formats: ["Travel Reels", "Destination Photography", "Vlogs", "UGC Videos"],
    strengths: ["Visual Storytelling", "Destination Promotion", "Creative Filming"],
  },
  Lifestyle: {
    specialties: ["Daily Vlogs", "Home & Living", "Personal Style", "Lifestyle Tips"],
    formats: ["Instagram Reels", "Lifestyle Photography", "Vlogs", "UGC Videos"],
    strengths: ["Relatable Content", "Creative Direction", "Brand Storytelling"],
  },
};

const defaultExpertise = {
  specialties: ["Product Reviews", "Lifestyle Content", "Brand Promotion", "Creative Content"],
  formats: ["Instagram Reels", "Product Photography", "UGC Videos", "Instagram Stories"],
  strengths: ["Creative Storytelling", "Product Presentation", "Brand Awareness"],
};

function ExpertiseGroup({ title, items }) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-[#34322E]">
        {title}
      </h3>

      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full bg-[#E6E3D6] px-4 py-2 text-xs font-medium text-[#555149]"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function CreatorExpertise({ creator }) {
  const category = creator.category || "Lifestyle";

  const categoryData =
    demoExpertise[category] || defaultExpertise;

  const specialties =
    creator.expertise?.length > 0
      ? creator.expertise
      : categoryData.specialties;

  const formats =
    creator.contentFormats?.length > 0
      ? creator.contentFormats
      : categoryData.formats;

  const strengths =
    creator.brandStrengths?.length > 0
      ? creator.brandStrengths
      : categoryData.strengths;

  return (
    <section className="mt-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
      {/* Header */}
      <div className="mb-7">
        <h2 className="text-lg font-semibold">Content Expertise</h2>
        <p className="mt-1 text-xs text-[#77746C]">
          Explore this creator&apos;s content specialties, formats and strengths.
        </p>
      </div>

      {/* Primary Niche */}
      <div className="mb-7 rounded-xl bg-[#E6E3D6] p-4">
        <p className="text-xs text-[#77746C]">Primary Niche</p>
        <p className="mt-2 text-base font-semibold text-[#34322E]">
          {category}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
        <ExpertiseGroup
          title="Content Specialties"
          items={specialties}
        />

        <ExpertiseGroup
          title="Content Formats"
          items={formats}
        />

        <div className="lg:col-span-2">
          <ExpertiseGroup
            title="Brand Collaboration Strengths"
            items={strengths}
          />
        </div>
      </div>
    </section>
  );
}
