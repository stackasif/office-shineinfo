
"use client";

import {
  MapPin,
  Users,
  BriefcaseBusiness,
  TrendingUp,
  Eye,
  ExternalLink,
  Languages,
  Clock,
  Video,
  Heart,
  MessageCircle,
} from "lucide-react";

import { FaInstagram } from "react-icons/fa6";

import creatorDemographics from "../../data/creatorDemographics";

import CreatorPortfolio from "./CreatorPortfolio";
import CreatorInsights from "./CreatorInsights";
import CreatorCollaborations from "./CreatorCollaborations";
import CreatorSimilar from "./CreatorSimilar";

// Format numbers using Indian number system
function formatNumber(value) {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  return Number(value).toLocaleString("en-IN");
}

// Rate Card
function CreatorRateCard({ creator }) {
  const rateCard = creator.rateCard || {};

  const rateItems = [
    { label: "Instagram Reel", value: rateCard.reel },
    { label: "Instagram Story", value: rateCard.story },
    { label: "Instagram Post", value: rateCard.staticPost },
    { label: "UGC Video", value: rateCard.ugcVideo },
  ];

  function formatPrice(amount) {
    if (amount === null || amount === undefined || amount === "") {
      return "Not Available";
    }

    return `₹${Number(amount).toLocaleString("en-IN")}`;
  }

  return (
    <section className="mt-5 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-4 sm:mt-6 sm:p-6 lg:p-7">
      <div className="mb-5">
        <h2 className="text-lg font-semibold">Rate Card</h2>
        <p className="mt-1 text-xs text-[#77746C]">
          Pricing for different content deliverables.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {rateItems.map((item) => (
          <div
            key={item.label}
            className="min-w-0 rounded-xl bg-[#E6E3D6] p-3 sm:p-4"
          >
            <p className="min-h-8 text-[10px] leading-4 text-[#77746C] sm:min-h-0 sm:text-xs">
              {item.label}
            </p>

            <p className="mt-2 break-words text-base font-semibold text-[#34322E] sm:text-xl">
              {formatPrice(item.value)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// Quick Information
function CreatorQuickInfo({ creator }) {
  const contentFormats =
    Array.isArray(creator.contentFormats) && creator.contentFormats.length > 0
      ? creator.contentFormats
      : Array.isArray(creator.formats) && creator.formats.length > 0
        ? creator.formats
        : ["Reels", "Stories", "UGC Videos"];

  const quickInfo = [
    {
      label: "Experience",
      value: creator.experience || "2+ Years",
      icon: BriefcaseBusiness,
    },
    {
      label: "Delivery Time",
      value: creator.deliveryTime || "5–7 Days",
      icon: Clock,
    },
  ];

  return (
    <section className="mt-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
      <div className="mb-5">
        <h2 className="text-lg font-semibold">Quick Info</h2>
        <p className="mt-1 text-xs text-[#77746C]">
          Important details about working with this creator.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {quickInfo.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl bg-[#E6E3D6] p-4"
            >
              <div className="flex items-center gap-2 text-xs text-[#77746C]">
                <Icon size={15} />
                {item.label}
              </div>

              <p className="mt-2 text-sm font-semibold">{item.value}</p>
            </div>
          );
        })}

        <div className="rounded-xl bg-[#E6E3D6] p-4">
          <div className="flex items-center gap-2 text-xs text-[#77746C]">
            <Video size={15} />
            Content Formats
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {contentFormats.map((format, index) => (
              <span
                key={`${format}-${index}`}
                className="rounded-full bg-[#ECEAE2] px-3 py-1 text-xs text-[#555149]"
              >
                {format}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Shared Creator Profile
export default function CreatorProfile({ creator, actions }) {
  const demographics = creatorDemographics[creator.slug] || {};

  const instagramUrl =
    creator.instagramUrl ||
    (creator.username
      ? `https://www.instagram.com/${creator.username.replace("@", "")}/`
      : null);

  const contentLanguages = Array.isArray(creator.languages)
    ? creator.languages
    : creator.languages
      ? [creator.languages]
      : [];

  const stats = [
    {
      label: "Followers",
      value: creator.followersDisplay || "—",
      icon: Users,
    },
    {
      label: "Engagement Rate",
      value: creator.engagementRate || "—",
      icon: TrendingUp,
    },
    {
      label: "Avg Views",
      value: creator.avgReelViews || "—",
      icon: Eye,
    },
    {
      label: "Avg Likes",
      value: formatNumber(demographics.avgLikes),
      icon: Heart,
    },
    {
      label: "Avg Comments",
      value: formatNumber(demographics.avgComments),
      icon: MessageCircle,
    },
    {
      label: "Completed Projects",
      value: creator.projects ?? "—",
      icon: BriefcaseBusiness,
    },
  ];

  return (
    <div className="flex flex-col gap-0 text-[#22201E]">
      {/* Creator Header */}
      <section className="rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-4 sm:p-6 lg:p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          {/* Creator Information */}
          <div className="flex min-w-0 flex-1 items-start gap-4 sm:gap-5">
            <img
              src={creator.image}
              alt={creator.alt || creator.name}
              className="h-full min-h-[180px] w-32 shrink-0 rounded-xl object-cover sm:w-40 sm:rounded-2xl"
            />

            <div className="min-w-0 flex-1">
              <h1 className="break-words text-xl font-semibold tracking-tight sm:text-2xl">
                {creator.name}
              </h1>

              <div className="mt-1 flex items-center gap-2 text-sm text-[#77746C]">
                <FaInstagram size={15} />
                <span className="truncate">{creator.username || "—"}</span>
              </div>

              <div className="mt-2 flex items-center gap-1.5 text-xs text-[#77746C]">
                <MapPin size={14} />
                {creator.location || "—"}
              </div>

              <div className="mt-2 flex items-start gap-1.5 text-xs text-[#77746C]">
                <Languages size={14} className="mt-0.5" />
                <span>
                  {contentLanguages.length > 0
                    ? contentLanguages.join(", ")
                    : "—"}
                </span>
              </div>

              <div className="mt-3">
                <span className="inline-block rounded-full bg-[#E6E3D6] px-3 py-1 text-xs font-medium">
                  {creator.category || "—"}
                </span>
              </div>

              <p className="mt-3 max-w-xl text-xs leading-5 text-[#77746C] sm:text-sm sm:leading-6">
                {creator.bio || "Bio not added yet."}
              </p>

              {instagramUrl ? (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-[#555149] hover:text-[#22201E]"
                >
                  <FaInstagram size={14} />
                  View on Instagram
                  <ExternalLink size={12} />
                </a>
              ) : (
                <span className="mt-3 inline-flex items-center gap-2 text-xs text-[#77746C]">
                  <FaInstagram size={14} />
                  Instagram link not added yet
                </span>
              )}
            </div>
          </div>

          {/* Profile Actions */}
          {actions && (
            <div className="flex w-full gap-2 sm:w-auto sm:gap-3 lg:shrink-0">
              {actions}
            </div>
          )}
        </div>

        {/* Creator Statistics */}
        <div className="mt-6 grid grid-cols-2 gap-2 border-t border-[#DAD7CB] pt-5 sm:mt-7 sm:grid-cols-3 sm:gap-3 sm:pt-6 xl:grid-cols-6">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="min-w-0 rounded-xl bg-[#E6E3D6] p-3 sm:p-4"
              >
                <div className="flex items-center gap-2 text-[10px] text-[#77746C] sm:text-xs">
                  <Icon size={14} className="shrink-0" />
                  <span>{item.label}</span>
                </div>

                <p className="mt-2 break-words text-lg font-semibold sm:text-xl">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Creator Details */}
      <CreatorRateCard creator={creator} />

      <CreatorPortfolio portfolio={creator.portfolio || []} />

      <CreatorInsights creator={creator} />

      <CreatorCollaborations creator={creator} />

      <CreatorQuickInfo creator={creator} />

      <CreatorSimilar creator={creator} />
    </div>
  );
}
