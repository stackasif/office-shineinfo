
"use client";

import {
  Users,
  MapPin,
  CalendarDays,
  Heart,
  Languages,
  TrendingUp,
  UserRound,
  Building2,
  Sparkles,
} from "lucide-react";

import creatorDemographics from "@/features/creators/data/creatorDemographics";

// Premium chart colors
const chartColors = {
  navy: "#354B68",
  blue: "#8298B1",
  teal: "#82A69C",
  terracotta: "#C98772",
  gold: "#C7A667",
  track: "#DAD7CB",
};

// Progress Bar
function ProgressBar({ percentage, color = chartColors.navy }) {
  const safePercentage = Math.min(
    100,
    Math.max(0, Number(percentage) || 0)
  );

  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#DAD7CB]">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{
          width: `${safePercentage}%`,
          backgroundColor: color,
        }}
      />
    </div>
  );
}



// Age Distribution
function AgeChart({ ageGroups }) {
  const barColors = [
    chartColors.blue,
    chartColors.navy,
    chartColors.teal,
    chartColors.terracotta,
    chartColors.gold,
  ];

  return (
    <div className="flex h-52 items-end justify-between gap-3 pt-4">
      {ageGroups.map((item, index) => {
        const percentage = Math.min(
          100,
          Math.max(0, Number(item.percentage) || 0)
        );

        // Scale bars so differences are easier to see.
        const barHeight = Math.min(100, (percentage / 50) * 100);

        return (
          <div
            key={item.label}
            className="flex h-full min-w-0 flex-1 flex-col items-center justify-end"
          >
            <div className="flex h-40 w-full flex-col items-center justify-end">
              <span className="mb-1 text-xs font-semibold text-[#34322E]">
                {percentage}%
              </span>

              <div className="flex h-full w-full items-end">
                <div
                  className="w-full rounded-t-md transition-all duration-500"
                  style={{
                    height: `${barHeight}%`,
                    backgroundColor: barColors[index % barColors.length],
                  }}
                />
              </div>
            </div>

            <span className="mt-2 whitespace-nowrap text-[10px] text-[#77746C]">
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// Gender Distribution
function GenderChart({ genders }) {
  const genderColors = {
    Male: chartColors.navy,
    Female: chartColors.blue,
    Other: chartColors.teal,
  };

  return (
    <div>
      {/* Combined Bar */}
      <div className="flex h-5 w-full overflow-hidden rounded-full bg-[#DAD7CB]">
        {genders.map((item) => (
          <div
            key={item.label}
            style={{
              width: `${Math.min(
                100,
                Math.max(0, Number(item.percentage) || 0)
              )}%`,
              backgroundColor:
                genderColors[item.label] || chartColors.gold,
            }}
          />
        ))}
      </div>

      {/* Gender Details */}
      <div className="mt-6 space-y-4">
        {genders.map((item) => (
          <div key={item.label}>
            <div className="mb-1.5 flex justify-between text-xs">
              <span className="flex items-center gap-2 text-[#555149]">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor:
                      genderColors[item.label] || chartColors.gold,
                  }}
                />
                {item.label}
              </span>

              <span className="font-semibold text-[#34322E]">
                {item.percentage}%
              </span>
            </div>

            <ProgressBar
              percentage={item.percentage}
              color={genderColors[item.label] || chartColors.gold}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// Top Audience Cities
function LocationChart({ locations }) {
  const barColors = [
    chartColors.navy,
    chartColors.blue,
    chartColors.teal,
  ];

  return (
    <div className="space-y-4">
      {locations.map((item, index) => (
        <div key={item.name}>
          <div className="mb-1.5 flex justify-between text-xs">
            <span className="text-[#555149]">{item.name}</span>

            <span className="font-semibold text-[#34322E]">
              {item.percentage}%
            </span>
          </div>

          <ProgressBar
            percentage={item.percentage}
            color={barColors[index % barColors.length]}
          />
        </div>
      ))}
    </div>
  );
}

// City Tier
function CityTierCards({ cityTier }) {
  const tiers = [
    {
      label: "Tier 1",
      value: cityTier.tier1,
      description: "Metro Cities",
      color: chartColors.navy,
    },
    {
      label: "Tier 2",
      value: cityTier.tier2,
      description: "Growing Cities",
      color: chartColors.blue,
    },
    {
      label: "Tier 3",
      value: cityTier.tier3,
      description: "Smaller Cities",
      color: chartColors.teal,
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {tiers.map((tier) => (
        <div
          key={tier.label}
          className="rounded-xl bg-[#E6E3D6] p-3 sm:p-4"
        >
          <div
            className="mb-3 h-1.5 w-8 rounded-full"
            style={{ backgroundColor: tier.color }}
          />

          <p className="text-xs font-semibold text-[#34322E]">
            {tier.label}
          </p>

          <p className="mt-2 text-lg font-semibold text-[#34322E]">
            {tier.value}%
          </p>

          <p className="mt-1 text-[9px] text-[#77746C] sm:text-[10px]">
            {tier.description}
          </p>
        </div>
      ))}
    </div>
  );
}

// Interest and Language Tags
function TagList({ items }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const name = typeof item === "string" ? item : item.name;
        const percentage =
          typeof item === "object" ? item.percentage : null;

        return (
          <span
            key={name}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#ECEAE2] px-3 py-2 text-xs font-medium text-[#555149]"
          >
            {name}

            {percentage != null && (
              <span className="font-semibold text-[#354B68]">
                {percentage}%
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export default function CreatorInsights({ creator }) {
  const demographics = creatorDemographics[creator.slug] || {};

  // Cities
  const cities = demographics.topCities?.length
    ? demographics.topCities
    : [
        { name: "Delhi", percentage: 31 },
        { name: "Mumbai", percentage: 21 },
        { name: "Jaipur", percentage: 13 },
      ];

  // Age Groups
 const ageGroups = demographics.ageDistribution?.length
  ? demographics.ageDistribution.map((item) => ({
      ...item,
      percentage: item.percentage ?? item.value,
    }))
  : [
      { label: "13–17", percentage: 5 },
      { label: "18–24", percentage: 44 },
      { label: "25–34", percentage: 35 },
      { label: "35–44", percentage: 11 },
      { label: "45+", percentage: 5 },
    ];
  // Gender
  const genders = demographics.genderDistribution?.length
  ? demographics.genderDistribution.map((item) => ({
      ...item,
      percentage: item.percentage ?? item.value,
    }))
  : [
      { label: "Male", percentage: 38 },
      { label: "Female", percentage: 59 },
      { label: "Other", percentage: 3 },
    ];

  // City Tier
  const cityTier = demographics.cityTier || {
    tier1: 62,
    tier2: 25,
    tier3: 13,
  };

  // Interests
  const interests = demographics.interests?.length
    ? demographics.interests
    : ["Fashion", "Streetwear", "Travel", "Lifestyle", "Shopping"];

  // Languages
  const languages = demographics.languages?.length
    ? demographics.languages
    : ["Hindi", "English", "Punjabi"];

  // const averageLikes = demographics.avgLikes ?? "5,800";
  // const averageComments = demographics.avgComments ?? "245";

  return (
    <section className="mt-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">

      {/* Section Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <Users size={19} className="text-[#354B68]" />

          <h2 className="text-lg font-semibold text-[#34322E]">
            Audience Insights
          </h2>
        </div>

        <p className="mt-1 text-xs text-[#77746C]">
          Understand the creator&apos;s audience.
        </p>
      </div>

      {/* Age and Gender */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

        {/* Age Distribution */}
        <div className="rounded-xl bg-[#E6E3D6] p-5">
          <div className="flex items-center gap-2">
            <CalendarDays size={17} className="text-[#8298B1]" />

            <h3 className="text-sm font-semibold text-[#34322E]">
              Age Distribution
            </h3>
          </div>

          <AgeChart ageGroups={ageGroups} />
        </div>

        {/* Gender Distribution */}
        <div className="rounded-xl bg-[#E6E3D6] p-5">
          <div className="flex items-center gap-2">
            <UserRound size={17} className="text-[#8298B1]" />

            <h3 className="text-sm font-semibold text-[#34322E]">
              Gender Distribution
            </h3>
          </div>

          <div className="mt-6">
            <GenderChart genders={genders} />
          </div>
        </div>

      </div>

      {/* Cities and City Tier */}
      <div className="mt-5 grid grid-cols-1 items-start gap-5 lg:grid-cols-2">

        <div className="rounded-xl bg-[#E6E3D6] p-5">
          <div className="mb-5 flex items-center gap-2">
            <MapPin size={17} className="text-[#8298B1]" />

            <h3 className="text-sm font-semibold text-[#34322E]">
              Top Audience Cities
            </h3>
          </div>

          <LocationChart locations={cities} />
        </div>

        <div className="rounded-xl bg-[#E6E3D6] p-5">
          <div className="mb-5 flex items-center gap-2">
            <Building2 size={17} className="text-[#8298B1]" />

            <h3 className="text-sm font-semibold text-[#34322E]">
              Audience by City Tier
            </h3>
          </div>

          <CityTierCards cityTier={cityTier} />
        </div>

      </div>

      {/* Interests and Languages */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">

        <div className="rounded-xl bg-[#E6E3D6] p-5">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles size={17} className="text-[#8298B1]" />

            <h3 className="text-sm font-semibold text-[#34322E]">
              Audience Interests
            </h3>
          </div>

          <TagList items={interests} icon={Heart} />
        </div>

        <div className="rounded-xl bg-[#E6E3D6] p-5">
          <div className="mb-4 flex items-center gap-2">
            <Languages size={17} className="text-[#8298B1]" />

            <h3 className="text-sm font-semibold text-[#34322E]">
              Audience Languages
            </h3>
          </div>

          <TagList items={languages} icon={Languages} />
        </div>

      </div>

      {/* Data Source */}
      <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#DAD7CB] pt-4">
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
