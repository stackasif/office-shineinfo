
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  Search,
  SlidersHorizontal,
  Clock3,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
} from "lucide-react";

import Sidebar from "../../../features/brands/components/dashboard/Sidebar";
import DashboardHeader from "../../../features/brands/components/dashboard/DashboardHeader";

import { getRequestsAsync } from "@/services/requests/requestService";
import { useAuth } from "@/features/auth/AuthContext";

const filters = [
  "All Requests",
  "Submitted",
  "Under Review",
  "Confirmed",
  "Rejected",
];

export default function RequestsPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All Requests");
  const [search, setSearch] = useState("");
  const [requests, setRequests] = useState([]);

  // Load requests from MongoDB API (when signed in) or localStorage
  useEffect(() => {
    let active = true;
    async function load() {
      const token = firebaseUser ? await getIdToken() : null;
      const list = await getRequestsAsync(token);
      if (active) setRequests(list);
    }
    load();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  // Filter requests
  const filteredRequests = requests.filter((request) => {
    const matchesFilter =
      activeFilter === "All Requests" ||
      request.status === activeFilter;

    const creatorName = request.creator?.name || "";

    const matchesSearch = creatorName
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Request statistics
  const totalRequests = requests.length;

  const pendingRequests = requests.filter(
    (request) =>
      request.status === "Submitted" ||
      request.status === "Under Review"
  ).length;

  const confirmedRequests = requests.filter(
    (request) => request.status === "Confirmed"
  ).length;

  // Format date
  function formatDate(date) {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  // Status styles
  function getStatusStyle(status) {
    switch (status) {
      case "Submitted":
        return "bg-[#E6E3D6] text-[#77746C]";

      case "Under Review":
        return "bg-[#E6E3D6] text-[#8A6D3B]";

      case "Confirmed":
        return "bg-[#E6E3D6] text-[#477451]";

      case "Rejected":
        return "bg-[#E6E3D6] text-[#A34D4D]";

      default:
        return "bg-[#E6E3D6] text-[#77746C]";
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

          {/* Page Heading */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold">
              My Requests
            </h1>

            <p className="mt-2 text-sm text-[#77746C]">
              Track and manage your creator selection requests.
            </p>
          </div>

          {/* Request Statistics */}
          <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                label: "Total Requests",
                value: totalRequests,
                icon: SlidersHorizontal,
              },
              {
                label: "Pending",
                value: pendingRequests,
                icon: Clock3,
              },
              {
                label: "Confirmed",
                value: confirmedRequests,
                icon: CheckCircle2,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[#77746C]">
                      {item.label}
                    </p>

                    <Icon
                      size={18}
                      className="text-[#77746C]"
                    />
                  </div>

                  <p className="mt-4 text-2xl font-semibold">
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Requests List */}
          <section className="rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">

            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-lg font-semibold">
                  Creator Requests
                </h2>

                <p className="mt-1 text-xs text-[#77746C]">
                  View and manage all your creator requests.
                </p>
              </div>

              {/* Search */}
              <div className="relative w-full lg:max-w-xs">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#77746C]"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search creators..."
                  className="w-full rounded-lg border border-[#DAD7CB] bg-[#E6E3D6] py-3 pl-10 pr-4 text-xs outline-none placeholder:text-[#99958B] focus:border-[#22201E]"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="mt-7 flex flex-wrap gap-2 border-b border-[#DAD7CB] pb-5">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-4 py-2.5 text-xs font-medium transition-colors ${
                    activeFilter === filter
                      ? "bg-[#22201E] text-white"
                      : "bg-[#E6E3D6] text-[#77746C] hover:text-[#22201E]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Requests */}
            {filteredRequests.length === 0 ? (
              <div className="flex min-h-72 flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6E3D6]">
                  <Clock3
                    size={25}
                    className="text-[#77746C]"
                  />
                </div>

                <h3 className="mt-5 text-base font-semibold">
                  {requests.length === 0
                    ? "No requests yet"
                    : "No requests found"}
                </h3>

                <p className="mt-2 max-w-sm text-xs leading-6 text-[#77746C]">
                  {requests.length === 0
                    ? "Your creator requests will appear here once you start selecting creators for your campaigns."
                    : "Try changing your search or selecting a different status filter."}
                </p>

                {requests.length === 0 && (
                  <Link
                    href="/dashboard/discover-creators"
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#22201E] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-[#3A3834]"
                  >
                    Discover Creators
                    <ArrowUpRight size={15} />
                  </Link>
                )}
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {filteredRequests.map((request) => (
                  <Link
                    key={request.id}
                    href={`/dashboard/requests/${request.id}`}
                    className="block rounded-xl border border-[#DAD7CB] bg-[#E6E3D6] p-4 transition-all hover:border-[#BDB9AA] hover:bg-[#EAE8DF] sm:p-5"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                      {/* Creator Information */}
                      <div className="flex items-center gap-4">
                        <img
                          src={request.creator?.image}
                          alt={request.creator?.name || "Creator"}
                          className="h-14 w-14 rounded-xl object-cover"
                        />

                        <div>
                          <h3 className="text-sm font-semibold">
                            {request.creator?.name}
                          </h3>

                          <p className="mt-1 text-xs text-[#77746C]">
                            {request.creator?.username}
                          </p>

                          <p className="mt-1 text-xs text-[#77746C]">
                            {request.selectedService?.name}
                          </p>
                        </div>
                      </div>

                      {/* Status */}
                      <div className="flex items-center gap-3">
                        <span
                          className={`rounded-full px-3 py-1.5 text-[11px] font-medium ${getStatusStyle(request.status)}`}
                        >
                          {request.status}
                        </span>
                      </div>
                    </div>

                    {/* Request Information */}
                    <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#DAD7CB] pt-4 sm:grid-cols-3">

                      <div>
                        <p className="text-[11px] text-[#77746C]">
                          Request ID
                        </p>

                        <p className="mt-1 text-xs font-medium">
                          {request.id}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] text-[#77746C]">
                          Campaign
                        </p>

                        <p className="mt-1 text-xs font-medium">
                          {request.campaignDetails?.campaignName}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] text-[#77746C]">
                          Submitted On
                        </p>

                        <p className="mt-1 text-xs font-medium">
                          {formatDate(request.createdAt)}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

          </section>
        </main>
      </div>
    </div>
  );
}
