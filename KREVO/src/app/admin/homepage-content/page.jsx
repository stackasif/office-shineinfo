"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function AdminHomepageContentPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [heroTitle, setHeroTitle] = useState("Connect Brands With Verified UGC Creators");
  const [heroSubtitle, setHeroSubtitle] = useState(
    "Discover vetted Indian UGC creators, review portfolios, and launch high-converting campaigns."
  );
  const [announcementBanner, setAnnouncementBanner] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/admin/homepage-content");
        if (res.ok) {
          const result = await res.json();
          if (result.success && result.data) {
            setHeroTitle(result.data.heroTitle || heroTitle);
            setHeroSubtitle(result.data.heroSubtitle || heroSubtitle);
            setAnnouncementBanner(result.data.announcementBanner || "");
          }
        }
      } catch {
        // Keep defaults
      }
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSave(event) {
    event.preventDefault();
    setMessage("");
    try {
      const token = firebaseUser ? await getIdToken() : null;
      const res = await fetch("/api/admin/homepage-content", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ heroTitle, heroSubtitle, announcementBanner }),
      });
      const result = await res.json();
      setMessage(result.message || "Homepage content updated.");
    } catch {
      setMessage("Unable to save homepage content.");
    }
  }

  return (
    <div className="max-w-3xl space-y-6 pb-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Homepage Content</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Update key messaging displayed on the public KREVO landing page.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] px-4 py-3 text-xs text-[#22201E]">
          {message}
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-6"
      >
        <div>
          <label className="mb-1.5 block text-xs font-medium">Hero Headline</label>
          <input
            type="text"
            value={heroTitle}
            onChange={(e) => setHeroTitle(e.target.value)}
            className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium">Hero Subtitle</label>
          <textarea
            rows={3}
            value={heroSubtitle}
            onChange={(e) => setHeroSubtitle(e.target.value)}
            className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium">
            Top Announcement Banner (optional)
          </label>
          <input
            type="text"
            value={announcementBanner}
            onChange={(e) => setAnnouncementBanner(e.target.value)}
            placeholder="e.g., Festive creator packages now open!"
            className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#22201E] px-5 py-2.5 text-xs font-medium text-[#F1EFE6]"
        >
          <Save size={14} /> Save Content
        </button>
      </form>
    </div>
  );
}
