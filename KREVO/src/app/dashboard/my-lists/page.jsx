
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, Trash2, Users } from "lucide-react";

import Sidebar from "../../../features/brands/components/dashboard/Sidebar";
import DashboardHeader from "../../../features/brands/components/dashboard/DashboardHeader";
import { creators as demoCreators } from "../../../features/creators/data/creatorsData";
import { useAuth } from "@/features/auth/AuthContext";

export default function MyListsPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [savedCreators, setSavedCreators] = useState([]);

  useEffect(() => {
    let active = true;
    async function loadSaved() {
      const savedSlugs = JSON.parse(
        localStorage.getItem("krevo-saved-creators") || "[]"
      );

      let dbSaved = [];
      if (firebaseUser) {
        try {
          const token = await getIdToken();
          const res = await fetch("/api/saved-creators", {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (res.ok) {
            const result = await res.json();
            if (result.success && Array.isArray(result.data)) {
              dbSaved = result.data.map((c) => ({
                ...c,
                id: c.externalId || String(c._id),
                href: `/dashboard/creators/${c.slug}`,
                followersDisplay:
                  c.followersDisplay || (c.followers ? `${c.followers}K` : "New"),
                image:
                  c.image ||
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop",
              }));
            }
          }
        } catch (err) {
          console.error("Failed to fetch saved creators:", err);
        }
      }

      // Also include any locally saved slugs from API/demo creators
      let allCreators = demoCreators;
      try {
        const res = await fetch("/api/creators?limit=100");
        if (res.ok) {
          const result = await res.json();
          if (result.success && Array.isArray(result.data) && result.data.length > 0) {
            allCreators = result.data;
          }
        }
      } catch {
        // Fallback to demoCreators
      }

      const localFiltered = allCreators.filter((creator) =>
        savedSlugs.includes(creator.slug)
      );

      // Merge DB + local without duplicates by slug
      const mergedMap = new Map();
      [...dbSaved, ...localFiltered].forEach((c) => {
        if (c?.slug) mergedMap.set(c.slug, c);
      });

      const mergedList = Array.from(mergedMap.values());
      if (active) {
        setSavedCreators(mergedList);
        localStorage.setItem(
          "krevo-saved-creators",
          JSON.stringify(mergedList.map((c) => c.slug))
        );
      }
    }

    loadSaved();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  async function removeSavedCreator(slug) {
    const updatedCreators = savedCreators.filter(
      (creator) => creator.slug !== slug
    );

    const updatedSlugs = updatedCreators.map(
      (creator) => creator.slug
    );

    localStorage.setItem(
      "krevo-saved-creators",
      JSON.stringify(updatedSlugs)
    );

    setSavedCreators(updatedCreators);

    if (firebaseUser) {
      try {
        const token = await getIdToken();
        await fetch(`/api/saved-creators?slug=${slug}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch (err) {
        console.error("Failed to remove saved creator:", err);
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#E6E3D6] text-[#22201E]">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-[238px]">
        <DashboardHeader
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className="px-4 pb-12 pt-24 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold">
              My Lists
            </h1>

            <p className="mt-2 text-sm text-[#77746C]">
              Manage and revisit your saved creators.
            </p>
          </div>

          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECEAE2]">
              <Bookmark size={20} />
            </div>

            <div>
              <p className="text-sm font-semibold">
                Saved Creators
              </p>

              <p className="text-xs text-[#77746C]">
                {savedCreators.length} creators saved
              </p>
            </div>
          </div>

          {savedCreators.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {savedCreators.map((creator) => (
                <div
                  key={creator.id}
                  className="rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <Link
                      href={creator.href}
                      className="flex min-w-0 items-center gap-3"
                    >
                      <img
                        src={creator.image}
                        alt={creator.name}
                        className="h-16 w-16 rounded-xl object-cover"
                      />

                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold">
                          {creator.name}
                        </h3>

                        <p className="mt-1 truncate text-xs text-[#77746C]">
                          {creator.username}
                        </p>
                      </div>
                    </Link>

                    <button
                      type="button"
                      onClick={() => removeSavedCreator(creator.slug)}
                      aria-label={`Remove ${creator.name} from saved creators`}
                      className="rounded-lg p-2 text-[#77746C] transition-colors hover:bg-[#DAD7CB] hover:text-[#22201E]"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#DAD7CB] pt-4">
                    <div>
                      <p className="text-xs font-medium">
                        {creator.category}
                      </p>

                      <p className="mt-2 flex items-center gap-1.5 text-xs text-[#77746C]">
                        <Users size={14} />
                        {creator.followersDisplay}
                      </p>
                    </div>

                    <Link
                      href={creator.href}
                      className="rounded-lg bg-[#22201E] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#3A3834]"
                    >
                      View Profile
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-[#C9C5B8] bg-[#ECEAE2] px-5 text-center">
              <Bookmark size={30} className="text-[#77746C]" />

              <h2 className="mt-5 text-base font-semibold">
                No saved creators yet
              </h2>

              <p className="mt-2 max-w-sm text-sm leading-6 text-[#77746C]">
                Save creators you like while exploring KREVO.
                They will appear here for easy access.
              </p>

              <Link
                href="/dashboard/discover-creators"
                className="mt-5 rounded-lg bg-[#22201E] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-[#3A3834]"
              >
                Discover Creators
              </Link>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
