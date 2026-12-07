
"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  Bookmark,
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

import creatorDemographics from "@/features/brands/data/creatorDemographics";

import CreatorCheckoutDrawer from "./CreatorCheckoutDrawer";
import CreatorPortfolio from "./CreatorPortfolio";
import CreatorInsights from "./CreatorInsights";
import CreatorCollaborations from "./CreatorCollaborations";
import CreatorSimilar from "./CreatorSimilar";
import CreatorSelectModal from "./CreatorSelectModal";
import CreatorToast from "./CreatorToast";

import Sidebar from "../dashboard/Sidebar";
import DashboardHeader from "../dashboard/DashboardHeader";

// Indian Currency Formatter
function formatINR(amount) {
  if (amount === null || amount === undefined || amount === "") {
    return "₹ —";
  }

  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

// Rate Card Component


function CreatorRateCard({ creator }) {
  const rateCard = creator.rateCard || {};

  const rateItems = [
    { label: "Instagram Reel", value: rateCard.reel },
    { label: "Instagram Story", value: rateCard.story },
    { label: "Instagram Post", value: rateCard.staticPost },
    { label: "UGC Video", value: rateCard.ugcVideo },
  ];

  function formatINR(amount) {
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
              {formatINR(item.value)}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}



// Quick Info Component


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

              <p className="mt-2 text-sm font-semibold">
                {item.value}
              </p>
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



export default function CreatorProfile({ creator }) {
  const router = useRouter();

  const [isCheckoutDrawerOpen, setIsCheckoutDrawerOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isToastVisible, setIsToastVisible] = useState(false);
  const [isSelectModalOpen, setIsSelectModalOpen] = useState(false);

  // Creator Selection
  function handleCreatorSelection(service) {
    setSelectedService(service);
    setIsSelectModalOpen(false);
    setIsCheckoutDrawerOpen(true);
  }

  // Proceed to Checkout
  function handleCheckout() {
    if (!selectedService) return;

    const checkoutData = {
      creator,
      selectedService,
    };

    sessionStorage.setItem(
      "krevo-checkout",
      JSON.stringify(checkoutData)
    );

    router.push("/dashboard/checkout");
  }

  // Check Saved Creator
  useEffect(() => {
    const savedCreators = JSON.parse(
      localStorage.getItem("krevo-saved-creators") || "[]"
    );

    setIsSaved(savedCreators.includes(creator.slug));
  }, [creator.slug]);

  // Save / Unsave Creator
  function toggleSaveCreator() {
    const savedCreators = JSON.parse(
      localStorage.getItem("krevo-saved-creators") || "[]"
    );

    let updatedCreators;

    if (savedCreators.includes(creator.slug)) {
      updatedCreators = savedCreators.filter(
        (slug) => slug !== creator.slug
      );
    } else {
      updatedCreators = [...savedCreators, creator.slug];
    }

    localStorage.setItem(
      "krevo-saved-creators",
      JSON.stringify(updatedCreators)
    );

    setIsSaved(updatedCreators.includes(creator.slug));
  }

  // Sidebar
  function openSidebar() {
    setIsSidebarOpen(true);
  }

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  // Instagram Profile URL
  const instagramUrl =
    creator.instagramUrl ||
    (creator.username
      ? `https://www.instagram.com/${creator.username.replace("@", "")}/`
      : null);

  // Creator Content Languages
  const contentLanguages = Array.isArray(creator.languages)
    ? creator.languages
    : creator.languages
      ? [creator.languages]
      : [];

  // Creator Demographics
const demographics = creatorDemographics[creator.slug] || {};

function formatNumber(value) {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  return Number(value).toLocaleString("en-IN");
}

// Key Statistics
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
    <div className="min-h-screen bg-[#E6E3D6] text-[#22201E]">

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      <div className="min-h-screen lg:pl-[238px]">

        <DashboardHeader onMenuClick={openSidebar} />

        <main className="px-4 pb-12 pt-24 sm:px-6 lg:px-8">

          {/* Back Navigation */}
          <div className="mb-6">
            <Link
              href="/dashboard/discover-creators"
              className="inline-flex items-center gap-2 text-xs text-[#77746C] transition-colors hover:text-[#22201E]"
            >
              <ArrowLeft size={16} />
              Back to Discover Creators
            </Link>
          </div>

          {/* Creator Header */}

{/* Creator Header */}
<section className="rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-4 sm:p-6 lg:p-7">

  <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">

    {/* Creator Information */}
    <div className="flex min-w-0 flex-1 items-start gap-4 sm:gap-5">

      <img
        src={creator.image}
        alt={creator.alt || creator.name}
        className="h-full min-h-[180px] w-32 sm:w-40 shrink-0 rounded-xl object-cover sm:rounded-2xl"
      />

      <div className="min-w-0 flex-1">

        <h1 className="break-words text-xl font-semibold tracking-tight sm:text-2xl">
          {creator.name}
        </h1>

        {/* Instagram Username */}
        <div className="mt-1 flex min-w-0 items-center gap-2 text-sm text-[#77746C]">
          <FaInstagram className="shrink-0" size={15} />
          <span className="truncate">{creator.username || "—"}</span>
        </div>

        {/* Location */}
        <div className="mt-2 flex items-center gap-1.5 text-xs text-[#77746C]">
          <MapPin className="shrink-0" size={14} />
          <span>{creator.location || "—"}</span>
        </div>

        {/* Content Languages */}
        <div className="mt-2 flex items-start gap-1.5 text-xs text-[#77746C]">
          <Languages className="mt-0.5 shrink-0" size={14} />
          <span className="break-words">
            {contentLanguages.length > 0
              ? contentLanguages.join(", ")
              : "—"}
          </span>
        </div>

        {/* Category */}
        <div className="mt-3">
          <span className="inline-block rounded-full bg-[#E6E3D6] px-3 py-1 text-xs font-medium">
            {creator.category || "—"}
          </span>
        </div>

        {/* Short Bio */}
        <p className="mt-3 max-w-xl text-xs leading-5 text-[#77746C] sm:text-sm sm:leading-6">
          {creator.bio || "Bio not added yet."}
        </p>

        {/* View Instagram */}
        {instagramUrl ? (
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-[#555149] transition-colors hover:text-[#22201E]"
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
    <div className="flex w-full gap-2 sm:w-auto sm:gap-3 lg:shrink-0">

      <button
        type="button"
        onClick={toggleSaveCreator}
        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#22201E]/20 px-3 py-3 text-xs font-medium text-[#22201E] transition-colors hover:bg-[#E6E3D6] sm:flex-none sm:px-5"
      >
        <Bookmark
          size={16}
          fill={isSaved ? "currentColor" : "none"}
        />
        {isSaved ? "Saved" : "Save Creator"}
      </button>

      <button
        type="button"
        onClick={() => setIsSelectModalOpen(true)}
        className="flex-1 rounded-lg bg-[#22201E] px-3 py-3 text-xs font-medium text-white transition-colors hover:bg-[#3A3834] sm:flex-none sm:px-5"
      >
        Select Creator →
      </button>

    </div>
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


          {/* 1. Rate Card */}
          <CreatorRateCard creator={creator} />

          {/* 2. Creator Portfolio */}
          <CreatorPortfolio portfolio={creator.portfolio || []} />

          {/* 3. Audience Insights */}
          <CreatorInsights creator={creator} />

          {/* 4. Past Brands */}
          <CreatorCollaborations creator={creator} />

          {/* 5. Quick Info */}
          <CreatorQuickInfo creator={creator} />

          {/* 6. Similar Creators */}
          <CreatorSimilar creator={creator} />

          {/* Creator Selection Modal */}
          <CreatorSelectModal
            creator={creator}
            isOpen={isSelectModalOpen}
            onClose={() => setIsSelectModalOpen(false)}
            onConfirm={handleCreatorSelection}
          />

          {/* Toast */}
          <CreatorToast
            message="Creator selected successfully!"
            isVisible={isToastVisible}
            onClose={() => setIsToastVisible(false)}
          />

          {/* Checkout Drawer */}
          <CreatorCheckoutDrawer
            isOpen={isCheckoutDrawerOpen}
            onClose={() => setIsCheckoutDrawerOpen(false)}
            creator={creator}
            selectedService={selectedService}
            onCheckout={handleCheckout}
          />

        </main>
      </div>
    </div>
  );
}
