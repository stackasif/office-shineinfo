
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
} from "lucide-react";

import { FaInstagram } from "react-icons/fa6";

import CreatorCheckoutDrawer from "./CreatorCheckoutDrawer";
import CreatorPortfolio from "./CreatorPortfolio";
import CreatorAbout from "./CreatorAbout";
import CreatorExpertise from "./CreatorExpertise";
import CreatorInsights from "./CreatorInsights";
import CreatorCollaborations from "./CreatorCollaborations";
import CreatorFAQs from "./CreatorFAQs";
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
    {
      label: "Instagram Reel",
      value: rateCard.reel,
    },
    {
      label: "Story (per frame / set)",
      value: rateCard.story,
    },
    {
      label: "Static Post / Carousel",
      value: rateCard.staticPost,
    },
    {
      label: "UGC Video (without posting)",
      value: rateCard.ugcVideo,
    },
    {
      label: "Bundle / Package",
      value: rateCard.bundle,
    },
  ];

  return (
    <section className="mt-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">

      <div className="mb-5">
        <h2 className="text-lg font-semibold">
          Rate Card
        </h2>

        <p className="mt-1 text-xs text-[#77746C]">
          Creator pricing for different content deliverables.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rateItems.map((item) => (
          <div
            key={item.label}
            className="rounded-xl bg-[#E6E3D6] p-4"
          >
            <p className="text-xs text-[#77746C]">
              {item.label}
            </p>

            <p className="mt-2 text-xl font-semibold">
              {formatINR(item.value)}
            </p>
          </div>
        ))}
      </div>

      {/* Starting Price */}
      <div className="mt-3 rounded-xl bg-[#E6E3D6] p-4">
        <p className="text-xs text-[#77746C]">
          Starting Price
        </p>

        <p className="mt-2 text-xl font-semibold">
          {formatINR(creator.price)}
        </p>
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
      label: "Avg Reel Views",
      value: creator.avgReelViews || "—",
      icon: Eye,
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
          <section className="rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">

            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

              {/* Creator Information */}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                <img
                  src={creator.image}
                  alt={creator.alt || creator.name}
                  className="h-28 w-28 rounded-2xl object-cover"
                />

                <div>

                  {/* Name */}
                  <h1 className="text-2xl font-semibold tracking-tight">
                    {creator.name}
                  </h1>

                  {/* Instagram Username */}
                  <div className="mt-1 flex items-center gap-2 text-sm text-[#77746C]">
                    <FaInstagram size={15} />
                    <span>{creator.username || "—"}</span>
                  </div>

                  {/* Location */}
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-[#77746C]">
                    <MapPin size={14} />
                    {creator.location || "—"}
                  </div>

                  {/* Content Languages */}
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-[#77746C]">
                    <Languages size={14} />

                    {contentLanguages.length > 0
                      ? contentLanguages.join(", ")
                      : "—"}
                  </div>

                  {/* Category */}
                  <div className="mt-3">
                    <span className="inline-block rounded-full bg-[#E6E3D6] px-3 py-1 text-xs font-medium">
                      {creator.category || "—"}
                    </span>
                  </div>

                  {/* Short Bio */}
                  <p className="mt-3 max-w-xl text-sm leading-6 text-[#77746C]">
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
              <div className="flex flex-wrap items-center gap-3">

                <button
                  type="button"
                  onClick={toggleSaveCreator}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#22201E]/20 px-5 py-3 text-xs font-medium text-[#22201E] transition-colors hover:bg-[#E6E3D6]"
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
                  className="rounded-lg bg-[#22201E] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-[#3A3834]"
                >
                  Select Creator →
                </button>

              </div>
            </div>

            {/* Key Statistics */}
            <div className="mt-7 grid grid-cols-1 gap-3 border-t border-[#DAD7CB] pt-6 sm:grid-cols-2 lg:grid-cols-4">

              {stats.map((item) => {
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

                    <p className="mt-2 text-xl font-semibold">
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

          {/* 3. Performance & Audience */}
          <CreatorInsights creator={creator} />

          {/* 4. About the Creator */}
          <CreatorAbout creator={creator} />

          {/* 5. Content Expertise */}
          <CreatorExpertise creator={creator} />

          {/* 6. Previous Collaborations */}
          <CreatorCollaborations creator={creator} />

          {/* 7. Similar Creators */}
          <CreatorSimilar creator={creator} />

          {/* 8. FAQs */}
          <CreatorFAQs creator={creator} />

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
