
"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";

import { ArrowLeft, Bookmark } from "lucide-react";

import SharedCreatorProfile from "@/features/creators/components/profile/CreatorProfile";

import CreatorCheckoutDrawer from "./CreatorCheckoutDrawer";
import CreatorSelectModal from "./CreatorSelectModal";
import CreatorToast from "./CreatorToast";

import Sidebar from "../dashboard/Sidebar";
import DashboardHeader from "../dashboard/DashboardHeader";
import { useAuth } from "@/features/auth/AuthContext";

export default function CreatorProfile({ creator }) {
  const router = useRouter();
  const { firebaseUser, getIdToken } = useAuth();

  const [isCheckoutDrawerOpen, setIsCheckoutDrawerOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isToastVisible, setIsToastVisible] = useState(false);
  const [isSelectModalOpen, setIsSelectModalOpen] = useState(false);

  // Handle creator selection
  function handleCreatorSelection(service) {
    setSelectedService(service);
    setIsSelectModalOpen(false);
    setIsCheckoutDrawerOpen(true);
  }

  // Proceed to checkout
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

  // Check whether creator is already saved
  useEffect(() => {
    Promise.resolve().then(() => {
      const savedCreators = JSON.parse(
        localStorage.getItem("krevo-saved-creators") || "[]"
      );

      setIsSaved(savedCreators.includes(creator.slug));
    });
  }, [creator.slug]);

  // Save or unsave creator
  async function toggleSaveCreator() {
    const savedCreators = JSON.parse(
      localStorage.getItem("krevo-saved-creators") || "[]"
    );

    const currentlySaved = savedCreators.includes(creator.slug);
    let updatedCreators;

    if (currentlySaved) {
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

    if (firebaseUser) {
      try {
        const token = await getIdToken();
        if (currentlySaved) {
          await fetch(`/api/saved-creators?slug=${creator.slug}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` },
          });
        } else {
          await fetch("/api/saved-creators", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ creatorSlug: creator.slug }),
          });
        }
      } catch (err) {
        console.error("Failed to sync saved creator:", err);
      }
    }
  }

  // Sidebar controls
  function openSidebar() {
    setIsSidebarOpen(true);
  }

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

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

          {/* Shared Creator Profile */}
          <SharedCreatorProfile
            creator={creator}
            actions={
              <>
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
              </>
            }
          />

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
