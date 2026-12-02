
"use client";

import {
  ArrowLeft,
  CheckCircle2,
  Pencil,
} from "lucide-react";

import { FaInstagram } from "react-icons/fa";

export default function ReviewRequest({
  creator,
  selectedService,
  campaignDetails,
  onBack,
  onSubmit,
}) {
  function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0,
    }).format(price);
  }

  function formatDate(date) {
    if (!date) return "Not provided";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  return (
    <section className="rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-6">

      {/* Heading */}
      <div className="mb-6">
        <h2 className="text-base font-semibold">
          Review Your Request
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#77746C]">
          Review all your campaign details before submitting your request.
        </p>
      </div>

      {/* Creator Details */}
      <div className="rounded-xl border border-[#DAD7CB] bg-[#E6E3D6] p-4">
        <h3 className="text-sm font-semibold">
          Selected Creator
        </h3>

        <div className="mt-4 flex items-center gap-4">
          <img
            src={creator.image}
            alt={creator.name}
            className="h-16 w-16 rounded-xl object-cover"
          />

          <div>
            <p className="text-sm font-semibold">
              {creator.name}
            </p>

            <p className="mt-1 text-xs text-[#77746C]">
              {creator.username}
            </p>

            <p className="mt-1 text-xs text-[#77746C]">
              {creator.category}
            </p>
          </div>
        </div>
      </div>

      {/* Instagram Service */}
      <div className="mt-5 rounded-xl border border-[#DAD7CB] bg-[#E6E3D6] p-4">
        <h3 className="text-sm font-semibold">
          Selected Service
        </h3>

        <div className="mt-4 flex items-start gap-3">
          <FaInstagram size={19} className="mt-1 shrink-0" />

          <div>
            <p className="text-sm font-medium">
              {selectedService.name}
            </p>

            <p className="mt-2 text-xs leading-5 text-[#77746C]">
              {selectedService.description}
            </p>

            <p className="mt-3 text-sm font-semibold">
              ₹{formatPrice(selectedService.minPrice)} – ₹
              {formatPrice(selectedService.maxPrice)}
            </p>
          </div>
        </div>
      </div>

      {/* Campaign Details */}
      <div className="mt-5 rounded-xl border border-[#DAD7CB] bg-[#E6E3D6] p-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold">
            Campaign Details
          </h3>

          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-medium text-[#77746C] transition-colors hover:text-[#22201E]"
          >
            <Pencil size={13} />
            Edit
          </button>
        </div>

        <div className="mt-5 space-y-5">

          <div>
            <p className="text-xs text-[#77746C]">
              Campaign Name
            </p>
            <p className="mt-1 text-sm font-medium">
              {campaignDetails.campaignName}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#77746C]">
              Brand / Product Name
            </p>
            <p className="mt-1 text-sm font-medium">
              {campaignDetails.brandName}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#77746C]">
              Product Category
            </p>
            <p className="mt-1 text-sm font-medium">
              {campaignDetails.category}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#77746C]">
              Campaign Description
            </p>
            <p className="mt-1 whitespace-pre-line text-sm leading-6">
              {campaignDetails.campaignDescription}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#77746C]">
              Content Requirements
            </p>
            <p className="mt-1 whitespace-pre-line text-sm leading-6">
              {campaignDetails.contentRequirements}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#77746C]">
              Expected Content Deadline
            </p>
            <p className="mt-1 text-sm font-medium">
              {formatDate(campaignDetails.deadline)}
            </p>
          </div>

          {campaignDetails.referenceUrl && (
            <div>
              <p className="text-xs text-[#77746C]">
                Reference URL
              </p>

              <a
                href={campaignDetails.referenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block break-all text-sm underline"
              >
                {campaignDetails.referenceUrl}
              </a>
            </div>
          )}

          {campaignDetails.additionalInstructions && (
            <div>
              <p className="text-xs text-[#77746C]">
                Additional Instructions
              </p>

              <p className="mt-1 whitespace-pre-line text-sm leading-6">
                {campaignDetails.additionalInstructions}
              </p>
            </div>
          )}

        </div>
      </div>

      {/* Estimated Price */}
      <div className="mt-5 rounded-xl border border-[#DAD7CB] bg-[#E6E3D6] p-4">
        <p className="text-xs text-[#77746C]">
          Estimated Campaign Price
        </p>

        <p className="mt-2 text-lg font-semibold">
          ₹{formatPrice(selectedService.minPrice)} – ₹
          {formatPrice(selectedService.maxPrice)}
        </p>

        <p className="mt-2 text-xs leading-5 text-[#77746C]">
          Final pricing will be confirmed after campaign requirements
          and creator availability are reviewed.
        </p>
      </div>

      {/* Submit Button */}
      <div className="mt-6 border-t border-[#DAD7CB] pt-5">
        <button
          type="button"
          onClick={onSubmit}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#22201E] px-5 py-4 text-sm font-medium text-white transition-colors hover:bg-[#3A3834]"
        >
          <CheckCircle2 size={17} />
          Submit Request
        </button>

        <button
          type="button"
          onClick={onBack}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-[#DAD7CB] px-5 py-3 text-sm font-medium transition-colors hover:bg-[#E6E3D6]"
        >
          <ArrowLeft size={16} />
          Back to Campaign Details
        </button>

        <p className="mt-3 text-center text-xs text-[#77746C]">
          Your request will be reviewed before the booking is confirmed.
        </p>
      </div>

    </section>
  );
}
