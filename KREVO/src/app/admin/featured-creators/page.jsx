"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";
import { creators as demoCreators } from "@/features/creators/data/creatorsData";

export default function AdminFeaturedCreatorsPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [creators, setCreators] = useState(demoCreators.slice(0, 12));
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/creators?limit=32");
        if (res.ok) {
          const result = await res.json();
          if (result.success && Array.isArray(result.data) && result.data.length > 0) {
            setCreators(result.data);
          }
        }
      } catch {
        // Fallback to demoCreators
      }
    }
    load();
  }, []);

  async function toggleFeatured(creator) {
    setMessage("");
    const id = creator._id || creator.id;
    const nextFeatured = !creator.isFeatured;
    setCreators((prev) =>
      prev.map((c) => ((c._id || c.id) === id ? { ...c, isFeatured: nextFeatured } : c))
    );

    try {
      const token = firebaseUser ? await getIdToken() : null;
      const res = await fetch(`/api/admin/creators/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ isFeatured: nextFeatured }),
      });
      if (res.ok) {
        setMessage(`${creator.name} ${nextFeatured ? "featured" : "unfeatured"}.`);
      }
    } catch {
      // Local state updated
    }
  }

  return (
    <div className="space-y-6 pb-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Featured Creators</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Select creators to highlight on the homepage and Brand Dashboard.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] px-4 py-3 text-xs text-[#22201E]">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {creators.map((creator) => (
          <div
            key={creator._id || creator.id}
            className="flex items-center justify-between rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-4"
          >
            <div>
              <p className="text-sm font-semibold text-[#22201E]">{creator.name}</p>
              <p className="text-xs text-[#777368]">
                {creator.category} • {creator.followersDisplay || `${creator.followers}K`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleFeatured(creator)}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium ${
                creator.isFeatured
                  ? "bg-[#22201E] text-[#F1EFE6]"
                  : "border border-[#D4D0C3] bg-[#F7F6F0] text-[#22201E]"
              }`}
            >
              <Star size={13} />
              {creator.isFeatured ? "Featured" : "Feature"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
