
import creatorDemographics from "@/features/brands/data/creatorDemographics";

function ProgressBar({ percentage, color = "bg-[#34322E]" }) {
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#D8D5C9]">
      <div
        className={`h-full rounded-full ${color}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

function LocationChart({ locations }) {
  return (
    <div className="space-y-4">
      {locations.map((item) => (
        <div key={item.name}>
          <div className="mb-1.5 flex justify-between text-xs">
            <span className="text-[#555149]">{item.name}</span>
            <span className="font-semibold">{item.percentage}%</span>
          </div>
          <ProgressBar percentage={item.percentage} />
        </div>
      ))}
    </div>
  );
}

function AgeChart({ ageGroups }) {
  return (
    <div className="flex h-48 items-end justify-between gap-3 pt-4">
      {ageGroups.map((item) => (
        <div
          key={item.label}
          className="flex h-full flex-1 flex-col items-center justify-end"
        >
          <span className="mb-2 text-[10px] font-semibold">
            {item.percentage}%
          </span>

          <div className="flex h-32 w-full items-end">
            <div
              className="w-full rounded-t-md bg-[#34322E]"
              style={{ height: `${item.percentage}%` }}
            />
          </div>

          <span className="mt-2 whitespace-nowrap text-[10px] text-[#77746C]">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function GenderChart({ genders }) {
  const genderColors = {
    Male: "bg-[#34322E]",
    Female: "bg-[#D77A9B]",
    Other: "bg-[#C7A667]",
  };

  return (
    <div>
      <div className="flex h-4 w-full overflow-hidden rounded-full bg-[#D8D5C9]">
        {genders.map((item) => (
          <div
            key={item.label}
            className={genderColors[item.label] || "bg-[#77746C]"}
            style={{ width: `${item.percentage}%` }}
          />
        ))}
      </div>

      <div className="mt-5 flex flex-wrap justify-between gap-3">
        {genders.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                genderColors[item.label] || "bg-[#77746C]"
              }`}
            />
            <span className="text-xs text-[#77746C]">
              {item.label}
            </span>
            <span className="text-xs font-semibold">
              {item.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TagList({ items }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={typeof item === "string" ? item : item.name}
          className="rounded-full bg-[#E6E3D6] px-3 py-2 text-xs font-medium text-[#555149]"
        >
          {typeof item === "string"
            ? item
            : `${item.name} ${item.percentage != null ? `· ${item.percentage}%` : ""}`}
        </span>
      ))}
    </div>
  );
}

export default function CreatorInsights({ creator }) {
  const demographics = creatorDemographics[creator.slug] || {};

  const locations = demographics.audienceLocation || [];
  const cities = demographics.topCities || [];
  const ageGroups = demographics.ageDistribution || [];
  const genders = demographics.genderDistribution || [];
  const interests = demographics.interests || [];
  const languages = demographics.languages || [];

  const metrics = [
    {
      label: "Engagement Rate",
      value: creator.engagementRate || "—",
    },
    {
      label: "Average Reel Views",
      value: creator.avgReelViews || "—",
    },
    {
      label: "Average Likes",
      value: demographics.avgLikes || "—",
    },
    {
      label: "Average Comments",
      value: demographics.avgComments || "—",
    },
  ];

  return (
    <section className="mt-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">

      {/* Section Heading */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold">
          Performance & Audience Insights
        </h2>
        <p className="mt-1 text-xs text-[#77746C]">
          Instagram performance and audience demographics.
        </p>
      </div>

      {/* Performance Metrics */}
      <div>
        <h3 className="mb-4 text-sm font-semibold">
          Performance Metrics
        </h3>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-[#E6E3D6] p-4"
            >
              <p className="text-xs text-[#77746C]">
                {item.label}
              </p>
              <p className="mt-3 text-xl font-semibold">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Audience Overview */}
      <div className="mt-6 rounded-xl bg-[#E6E3D6] p-5">
        <h3 className="text-sm font-semibold">
          Audience Overview
        </h3>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs text-[#77746C]">
              Audience in India
            </p>
            <p className="mt-2 text-2xl font-semibold">
              {demographics.indiaPercentage ?? "—"}
              {demographics.indiaPercentage != null ? "%" : ""}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#77746C]">
              Primary Audience City
            </p>
            <p className="mt-2 text-2xl font-semibold">
              {demographics.primaryCity || "—"}
            </p>
          </div>
        </div>
      </div>

      {/* Audience Location */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">

        <div className="rounded-xl bg-[#E6E3D6] p-5">
          <h3 className="text-sm font-semibold">
            Top Audience Countries
          </h3>
          <p className="mb-5 mt-1 text-xs text-[#77746C]">
            Audience distribution by country.
          </p>

          <LocationChart locations={locations} />
        </div>

        <div className="rounded-xl bg-[#E6E3D6] p-5">
          <h3 className="text-sm font-semibold">
            Top Audience Cities
          </h3>
          <p className="mb-5 mt-1 text-xs text-[#77746C]">
            Cities where the creator&apos;s audience is located.
          </p>

          <LocationChart locations={cities} />
        </div>
      </div>

      {/* City Tier */}
      <div className="mt-5 rounded-xl bg-[#E6E3D6] p-5">
        <h3 className="text-sm font-semibold">
          Audience by City Tier
        </h3>
        <p className="mb-4 mt-1 text-xs text-[#77746C]">
          Distribution across metropolitan and other cities.
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
{[
  { label: "Tier 1", percentage: demographics.cityTier?.tier1 ?? null },
  { label: "Tier 2", percentage: demographics.cityTier?.tier2 ?? null },
  { label: "Tier 3", percentage: demographics.cityTier?.tier3 ?? null },
].map((item) => (
  <div key={item.label} className="rounded-lg bg-[#F0EEE7] p-4">
    <p className="text-xs text-[#77746C]">{item.label}</p>
    <p className="mt-2 text-xl font-semibold text-[#34322E]">
      {item.percentage === null ? "—" : `${item.percentage}%`}
    </p>
  </div>
))}

        </div>
      </div>

      {/* Age and Gender */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">

        <div className="rounded-xl bg-[#E6E3D6] p-5">
          <h3 className="text-sm font-semibold">
            Age Distribution
          </h3>
          <p className="mt-1 text-xs text-[#77746C]">
            Audience breakdown by age groups.
          </p>

          <AgeChart
            ageGroups={
              ageGroups.length > 0
                ? ageGroups
                : [
                    { label: "13–17", percentage: 0 },
                    { label: "18–24", percentage: 0 },
                    { label: "25–34", percentage: 0 },
                    { label: "35–44", percentage: 0 },
                    { label: "45+", percentage: 0 },
                  ]
            }
          />
        </div>

        <div className="rounded-xl bg-[#E6E3D6] p-5">
          <h3 className="text-sm font-semibold">
            Gender Distribution
          </h3>
          <p className="mt-1 text-xs text-[#77746C]">
            Audience breakdown by gender.
          </p>

          <GenderChart
            genders={
              genders.length > 0
                ? genders
                : [
                    { label: "Male", percentage: 0 },
                    { label: "Female", percentage: 0 },
                    { label: "Other", percentage: 0 },
                  ]
            }
          />
        </div>
      </div>

      {/* Audience Interests */}
      <div className="mt-5 rounded-xl bg-[#E6E3D6] p-5">
        <h3 className="text-sm font-semibold">
          Audience Interests
        </h3>
        <p className="mb-4 mt-1 text-xs text-[#77746C]">
          Topics and categories your audience is interested in.
        </p>

        <TagList
          items={
            interests.length > 0
              ? interests
              : ["Fashion", "Beauty", "Fitness", "Travel", "Food", "Technology"]
          }
        />
      </div>

      {/* Audience Languages */}
      <div className="mt-5 rounded-xl bg-[#E6E3D6] p-5">
        <h3 className="text-sm font-semibold">
          Audience Languages
        </h3>
        <p className="mb-4 mt-1 text-xs text-[#77746C]">
          Languages spoken by the creator&apos;s audience.
        </p>

        <TagList
          items={
            languages.length > 0
              ? languages
              : ["Hindi", "English", "Hinglish", "Regional Languages"]
          }
        />
      </div>

      {/* Data Source */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#DAD7CB] pt-4">
        <span className="text-[11px] text-[#77746C]">
          Data Source
        </span>

        <span className="rounded-full border border-[#C9C5B8] bg-[#E6E3D6] px-3 py-1.5 text-[10px] font-medium text-[#77746C]">
          {creator.dataSource === "instagram_api"
            ? "Verified by Instagram"
            : creator.dataSource === "self_reported"
              ? "Self-reported"
              : "Demo Data"}
        </span>
      </div>

    </section>
  );
}
