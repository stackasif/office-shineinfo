"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Inbox, Handshake, ShieldCheck, Wallet, ArrowRight } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function CreatorHomePage() {
  const { user, firebaseUser, getIdToken } = useAuth();
  const [stats, setStats] = useState({
    pendingRequests: 0,
    activeCollaborations: 0,
    completedCollaborations: 0,
    verificationStatus: "Not Submitted",
  });

  useEffect(() => {
    async function loadSummary() {
      if (!firebaseUser) return;
      try {
        const token = await getIdToken();
        const headers = { Authorization: `Bearer ${token}` };

        const [reqRes, collabRes, profileRes] = await Promise.all([
          fetch("/api/requests", { headers }),
          fetch("/api/collaborations", { headers }),
          fetch("/api/creators/profile", { headers }),
        ]);

        const reqData = reqRes.ok ? await reqRes.json() : null;
        const collabData = collabRes.ok ? await collabRes.json() : null;
        const profileData = profileRes.ok ? await profileRes.json() : null;

        const requests = reqData?.data || [];
        const collabs = collabData?.data || [];

        setStats({
          pendingRequests: requests.filter(
            (r) =>
              r.status === "Awaiting Creator Response" ||
              r.status === "Approved for Coordination"
          ).length,
          activeCollaborations: collabs.filter((c) => c.status !== "Completed").length,
          completedCollaborations: collabs.filter((c) => c.status === "Completed").length,
          verificationStatus:
            profileData?.data?.verificationStatus || "Not Submitted",
        });
      } catch (err) {
        console.error("Failed to load creator summary:", err);
      }
    }

    loadSummary();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  const cards = [
    {
      label: "Pending Requests",
      value: stats.pendingRequests,
      icon: Inbox,
      href: "/creator/requests",
    },
    {
      label: "Active Collaborations",
      value: stats.activeCollaborations,
      icon: Handshake,
      href: "/creator/collaborations",
    },
    {
      label: "Completed Projects",
      value: stats.completedCollaborations,
      icon: Wallet,
      href: "/creator/earnings",
    },
    {
      label: "Verification Status",
      value: stats.verificationStatus,
      icon: ShieldCheck,
      href: "/creator/profile",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs text-[#777368]">Welcome back{user?.name ? `, ${user.name}` : ""}</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#22201E]">
            Creator Studio Overview
          </h2>
        </div>

        <Link
          href="/creator/profile"
          className="inline-flex items-center gap-2 rounded-lg bg-[#22201E] px-4 py-2 text-xs font-medium text-[#F1EFE6] hover:bg-[#3A3834]"
        >
          Complete My Profile <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-5 transition hover:border-[#22201E]"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#777368]">{card.label}</p>
                <Icon size={18} className="text-[#777368]" />
              </div>
              <p className="mt-3 text-xl font-semibold text-[#22201E]">{card.value}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-6">
          <h3 className="text-base font-semibold text-[#22201E]">Quick Actions</h3>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Link
              href="/creator/portfolio"
              className="rounded-xl border border-[#D4D0C3] bg-[#F7F6F0] p-4 text-xs font-medium text-[#22201E] hover:bg-[#ECEAE2]"
            >
              Upload Portfolio Reels &amp; Images
            </Link>
            <Link
              href="/creator/services"
              className="rounded-xl border border-[#D4D0C3] bg-[#F7F6F0] p-4 text-xs font-medium text-[#22201E] hover:bg-[#ECEAE2]"
            >
              Update Services &amp; Rate Card
            </Link>
            <Link
              href="/creator/availability"
              className="rounded-xl border border-[#D4D0C3] bg-[#F7F6F0] p-4 text-xs font-medium text-[#22201E] hover:bg-[#ECEAE2]"
            >
              Manage Weekly Availability
            </Link>
            <Link
              href="/creator/requests"
              className="rounded-xl border border-[#D4D0C3] bg-[#F7F6F0] p-4 text-xs font-medium text-[#22201E] hover:bg-[#ECEAE2]"
            >
              Review Brand Requests
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-6">
          <h3 className="text-base font-semibold text-[#22201E]">Creator Onboarding Checklist</h3>
          <ul className="mt-4 space-y-3 text-xs text-[#777368]">
            <li>1. Complete your bio, categories, languages, and Instagram handle.</li>
            <li>2. Add at least 2 portfolio videos or images.</li>
            <li>3. Set transparent pricing for Reels, Stories, and UGC Videos.</li>
            <li>4. Submit verification so KREVO Admin can approve your public profile.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
