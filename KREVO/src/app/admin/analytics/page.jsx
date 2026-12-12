"use client";

import { useEffect, useState } from "react";
import DashboardAnalytics from "@/features/admin/components/dashboard/DashboardAnalytics";
import { useAuth } from "@/features/auth/AuthContext";

export default function AdminAnalyticsPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [overview, setOverview] = useState({
    totalBrands: 0,
    totalCreators: 32,
    totalRequests: 0,
    totalCollaborations: 0,
  });

  useEffect(() => {
    async function load() {
      try {
        const token = firebaseUser ? await getIdToken() : null;
        const res = await fetch("/api/admin/overview", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        if (res.ok) {
          const result = await res.json();
          if (result.success && result.data) {
            setOverview(result.data);
          }
        }
      } catch {
        // Keep defaults
      }
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  return (
    <div className="space-y-6 pb-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Marketplace Analytics</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Key metrics across Brands, Creators, Requests, and Collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5">
          <p className="text-xs text-[#777368]">Total Creators</p>
          <p className="mt-2 text-2xl font-semibold">{overview.totalCreators}</p>
        </div>
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5">
          <p className="text-xs text-[#777368]">Total Brands</p>
          <p className="mt-2 text-2xl font-semibold">{overview.totalBrands}</p>
        </div>
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5">
          <p className="text-xs text-[#777368]">Campaign Requests</p>
          <p className="mt-2 text-2xl font-semibold">{overview.totalRequests}</p>
        </div>
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5">
          <p className="text-xs text-[#777368]">Collaborations</p>
          <p className="mt-2 text-2xl font-semibold">{overview.totalCollaborations}</p>
        </div>
      </div>

      <DashboardAnalytics />
    </div>
  );
}
