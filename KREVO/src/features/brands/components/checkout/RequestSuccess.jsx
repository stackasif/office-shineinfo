
"use client";

import Link from "next/link";
import {
  CheckCircle2,
  ClipboardCheck,
  ArrowRight,
  Clock3,
} from "lucide-react";

export default function RequestSuccess({
  request,
}) {
  if (!request) {
    return null;
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-6 text-center sm:p-10">

        {/* Success Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E6E3D6]">
          <CheckCircle2
            size={34}
            className="text-[#22201E]"
          />
        </div>

        {/* Heading */}
        <h1 className="mt-6 text-2xl font-semibold text-[#22201E]">
          Request Submitted!
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#77746C]">
          Your creator campaign request has been successfully submitted.
          Our team will review your requirements and coordinate with
          the selected creator.
        </p>

        {/* Request ID */}
        <div className="mt-8 rounded-xl border border-[#DAD7CB] bg-[#E6E3D6] p-5">
          <div className="flex items-center justify-center gap-2 text-xs text-[#77746C]">
            <ClipboardCheck size={15} />
            Request ID
          </div>

          <p className="mt-2 break-all text-lg font-semibold tracking-wide text-[#22201E]">
            {request.id}
          </p>
        </div>

        {/* Request Details */}
        <div className="mt-5 space-y-4 rounded-xl border border-[#DAD7CB] bg-[#E6E3D6] p-5 text-left">

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-[#77746C]">
              Campaign
            </span>

            <span className="text-right font-medium">
              {request.campaignDetails.campaignName}
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-[#77746C]">
              Creator
            </span>

            <span className="text-right font-medium">
              {request.creator.name}
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-[#77746C]">
              Service
            </span>

            <span className="text-right font-medium">
              {request.selectedService.name}
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-[#77746C]">
              Status
            </span>

            <span className="font-medium">
              {request.status}
            </span>
          </div>

          <div className="flex items-center gap-2 border-t border-[#DAD7CB] pt-4 text-xs text-[#77746C]">
            <Clock3 size={15} />
            Waiting for request review
          </div>

        </div>

        {/* Actions */}
        <div className="mt-7 space-y-3">

          <Link
            href="/dashboard/requests"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#22201E] px-5 py-4 text-sm font-medium text-white transition-colors hover:bg-[#3A3834]"
          >
            View My Requests
            <ArrowRight size={17} />
          </Link>

          <Link
            href="/dashboard"
            className="block w-full rounded-lg border border-[#DAD7CB] px-5 py-3 text-sm font-medium text-[#22201E] transition-colors hover:bg-[#E6E3D6]"
          >
            Back to Dashboard
          </Link>

        </div>

        <p className="mt-5 text-xs leading-5 text-[#99958B]">
          Your booking is not confirmed yet. Final pricing and
          scheduling will be shared after review.
        </p>

      </div>
    </div>
  );
}
