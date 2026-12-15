
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

import {
  ArrowLeft,
  Clock3,
  CheckCircle2,
  CalendarDays,
  FileText,
} from "lucide-react";

import { FaInstagram } from "react-icons/fa"

import Sidebar from "../../../../features/brands/components/dashboard/Sidebar";
import DashboardHeader from "../../../../features/brands/components/dashboard/DashboardHeader";

import { getRequestById } from "@/services/requests/requestService";
import { useAuth } from "@/features/auth/AuthContext";

export default function RequestDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { firebaseUser, getIdToken } = useAuth();

  const [request, setRequest] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      if (firebaseUser) {
        try {
          const token = await getIdToken();
          const res = await fetch(`/api/requests/${params.id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (res.ok) {
            const result = await res.json();
            if (active && result.success && result.data) {
              const r = result.data;
              setRequest({
                ...r,
                id: r.requestCode || r._id,
                creator: {
                  slug: r.creatorSlug,
                  name: r.creatorName,
                },
                campaignDetails: {
                  campaignTitle: r.campaignTitle,
                  campaignBrief: r.campaignBrief,
                  deliverables: r.deliverables,
                  deadline: r.requestedDeadline,
                },
              });
              setIsLoading(false);
              return;
            }
          }
        } catch (err) {
          console.error("Failed to fetch request details:", err);
        }
      }

      const savedRequest = getRequestById(params.id);
      if (active) {
        setRequest(savedRequest);
        setIsLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id, firebaseUser]);

  function formatDate(date) {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#E6E3D6] text-sm text-[#77746C]">
        Loading request details...
      </div>
    );
  }

  if (!request) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#E6E3D6] px-5 text-center text-[#22201E]">
        <h1 className="text-xl font-semibold">Request not found</h1>

        <p className="mt-2 text-sm text-[#77746C]">
          This request may have been removed or does not exist.
        </p>

        <Link
          href="/dashboard/requests"
          className="mt-6 rounded-lg bg-[#22201E] px-5 py-3 text-xs font-medium text-white"
        >
          Back to My Requests
        </Link>
      </div>
    );
  }

  const { creator, selectedService, campaignDetails } = request;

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

          {/* Back Button */}
          <button
            onClick={() => router.push("/dashboard/requests")}
            className="mb-6 flex items-center gap-2 text-xs text-[#77746C] transition-colors hover:text-[#22201E]"
          >
            <ArrowLeft size={16} />
            Back to My Requests
          </button>

          {/* Page Heading */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-semibold">
                Request Details
              </h1>

              <p className="mt-2 text-sm text-[#77746C]">
                View your creator request and campaign information.
              </p>
            </div>

            <span className="w-fit rounded-full bg-[#E6E3D6] px-4 py-2 text-xs font-medium text-[#77746C]">
              {request.status}
            </span>
          </div>

          {/* Request Overview */}
          <section className="mb-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
            <h2 className="text-base font-semibold">
              Request Overview
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div>
                <p className="text-xs text-[#77746C]">Request ID</p>
                <p className="mt-2 text-sm font-medium">{request.id}</p>
              </div>

              <div>
                <p className="text-xs text-[#77746C]">Submitted On</p>
                <p className="mt-2 text-sm font-medium">
                  {formatDate(request.createdAt)}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#77746C]">Current Status</p>
                <p className="mt-2 text-sm font-medium">
                  {request.status}
                </p>
              </div>
            </div>
          </section>

          {/* Creator Details */}
          <section className="mb-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
            <h2 className="text-base font-semibold">
              Selected Creator
            </h2>

            <div className="mt-5 flex items-center gap-4">
              <img
                src={creator?.image}
                alt={creator?.name || "Creator"}
                className="h-16 w-16 rounded-xl object-cover"
              />

              <div>
                <h3 className="text-sm font-semibold">
                  {creator?.name}
                </h3>

                <p className="mt-1 text-xs text-[#77746C]">
                  {creator?.username}
                </p>

                <p className="mt-1 text-xs text-[#77746C]">
                  {creator?.category}
                </p>
              </div>
            </div>
          </section>

          {/* Selected Service */}
          <section className="mb-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
            <div className="flex items-center gap-2">
              <FaInstagram size={18} />
              <h2 className="text-base font-semibold">
                Selected Instagram Service
              </h2>
            </div>

            <h3 className="mt-5 text-sm font-semibold">
              {selectedService?.name}
            </h3>

            <p className="mt-2 text-xs leading-6 text-[#77746C]">
              {selectedService?.description}
            </p>

            <p className="mt-3 text-xs text-[#77746C]">
              Estimated Price: ₹
              {selectedService?.minPrice?.toLocaleString("en-IN")}
              {" - "}₹
              {selectedService?.maxPrice?.toLocaleString("en-IN")}
            </p>
          </section>

          {/* Campaign Details */}
          <section className="rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
            <div className="flex items-center gap-2">
              <FileText size={18} />
              <h2 className="text-base font-semibold">
                Campaign Details
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs text-[#77746C]">Campaign Name</p>
                <p className="mt-2 text-sm font-medium">
                  {campaignDetails?.campaignName || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#77746C]">Brand Name</p>
                <p className="mt-2 text-sm font-medium">
                  {campaignDetails?.brandName || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#77746C]">Category</p>
                <p className="mt-2 text-sm font-medium">
                  {campaignDetails?.category || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#77746C]">Deadline</p>
                <p className="mt-2 flex items-center gap-2 text-sm font-medium">
                  <CalendarDays size={15} />
                  {formatDate(campaignDetails?.deadline)}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-[#DAD7CB] pt-6">
              <p className="text-xs text-[#77746C]">
                Campaign Description
              </p>

              <p className="mt-2 text-sm leading-7">
                {campaignDetails?.campaignDescription || "Not provided"}
              </p>
            </div>

            <div className="mt-6">
              <p className="text-xs text-[#77746C]">
                Content Requirements
              </p>

              <p className="mt-2 text-sm leading-7">
                {campaignDetails?.contentRequirements || "Not provided"}
              </p>
            </div>

            {campaignDetails?.referenceUrl && (
              <div className="mt-6">
                <p className="text-xs text-[#77746C]">
                  Reference URL
                </p>

                <a
                  href={campaignDetails.referenceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block break-all text-sm underline"
                >
                  {campaignDetails.referenceUrl}
                </a>
              </div>
            )}

            {campaignDetails?.additionalInstructions && (
              <div className="mt-6">
                <p className="text-xs text-[#77746C]">
                  Additional Instructions
                </p>

                <p className="mt-2 text-sm leading-7">
                  {campaignDetails.additionalInstructions}
                </p>
              </div>
            )}
          </section>

          {/* Request Status Note */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#DAD7CB] bg-[#ECEAE2] p-5">
            <Clock3 size={18} className="mt-0.5 shrink-0 text-[#77746C]" />

            <div>
              <h3 className="text-sm font-semibold">
                Request Submitted Successfully
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#77746C]">
                Your request has been submitted to KREVO. Our team will
                review the campaign requirements and coordinate with the
                creator. The booking is not confirmed yet.
              </p>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
