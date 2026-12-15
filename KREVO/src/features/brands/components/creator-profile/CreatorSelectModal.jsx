
"use client";

import { useState } from "react";
import { X, ChevronDown } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

import { creatorServices } from "../../../creators/data/creatorServices";

export default function CreatorSelectModal({
  creator,
  isOpen,
  onClose,
  onConfirm,
}) {
  const availableServices =
    Array.isArray(creator?.services) && creator.services.length > 0
      ? creator.services
      : creatorServices;

  const [selectedServiceId, setSelectedServiceId] = useState(
    availableServices[0]?.id || creatorServices[0].id
  );

  if (!isOpen || !creator) {
    return null;
  }

  // Creator ke rate card se service price find karo
  const rateCard = creator.rateCard || {};

  const rateCardMapping = {
    "instagram-reel": "reel",
    "instagram-story": "story",
    "instagram-feed-post": "staticPost",
    "ugc-video": "ugcVideo",
  };

  const selectedService =
    availableServices.find((service) => service.id === selectedServiceId) ||
    availableServices[0];

  // Individual creator price
  function getServicePrice(service) {
    const rateCardKey = rateCardMapping[service.id];
    const ratePrice = rateCardKey ? rateCard[rateCardKey] : null;

    if (typeof ratePrice === "number" && ratePrice > 0) {
      return ratePrice;
    }

    return typeof service.minPrice === "number" && service.minPrice > 0
      ? service.minPrice
      : null;
  }

  function formatPrice(price) {
    if (price === null || price === undefined) {
      return "Not Available";
    }

    return `₹${Number(price).toLocaleString("en-IN")}`;
  }

  const selectedPrice = selectedService
    ? getServicePrice(selectedService)
    : null;

  function handleSelection() {
    if (selectedPrice === null) return;

    onConfirm({
      ...selectedService,
      price: selectedPrice,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="relative w-full max-w-lg rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-6 shadow-xl">

        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 rounded-lg p-2 text-[#77746C] transition-colors hover:bg-[#DAD7CB]"
        >
          <X size={19} />
        </button>

        <div className="pr-10">
          <h2 className="text-xl font-semibold">
            Select Creator
          </h2>

          <p className="mt-2 text-sm text-[#77746C]">
            Choose an Instagram service for your campaign.
          </p>
        </div>

        {/* Creator Information */}
        <div className="mt-6 flex items-center gap-4 rounded-xl bg-[#E6E3D6] p-4">
          <img
            src={creator.image}
            alt={creator.name}
            className="h-16 w-16 rounded-xl object-cover"
          />

          <div className="min-w-0">
            <h3 className="text-sm font-semibold">
              {creator.name}
            </h3>

            <p className="mt-1 text-xs text-[#77746C]">
              {creator.username}
            </p>

            <p className="mt-2 text-xs text-[#77746C]">
              {creator.category}
            </p>
          </div>
        </div>

        {/* Service Selection */}
        <div className="mt-6">
          <label className="mb-2 block text-xs font-medium">
            Select Instagram Service
          </label>

          <div className="relative">
            <FaInstagram
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#77746C]"
            />

            <select
              value={selectedServiceId}
              onChange={(event) =>
                setSelectedServiceId(event.target.value)
              }
              className="w-full appearance-none rounded-lg border border-[#DAD7CB] bg-[#F7F6F0] py-3 pl-10 pr-10 text-sm outline-none focus:border-[#22201E]"
            >
              {availableServices.map((service) => {
                const price = getServicePrice(service);
                const isAvailable = price !== null;

                return (
                  <option
                    key={service.id}
                    value={service.id}
                    disabled={!isAvailable}
                  >
                    {service.name}
                    {isAvailable ? "" : " (Not Available)"}
                  </option>
                );
              })}
            </select>

            <ChevronDown
              size={17}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#77746C]"
            />
          </div>
        </div>

        {/* Selected Service Details */}
        {selectedService && (
          <div className="mt-5 rounded-xl border border-[#DAD7CB] bg-[#E6E3D6] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-[#77746C]">
                  Selected Service
                </p>

                <h3 className="mt-1 text-sm font-semibold">
                  {selectedService.name}
                </h3>
              </div>

              <div className="text-right">
                <p className="text-lg font-semibold">
                  {formatPrice(selectedPrice)}
                </p>

                <p className="mt-1 text-[11px] text-[#77746C]">
                  {selectedService.unit}
                </p>
              </div>
            </div>

            <div className="my-4 border-t border-[#DAD7CB]" />

            <p className="text-xs leading-6 text-[#77746C]">
              {selectedService.description}
            </p>
          </div>
        )}

        {/* Creator Description */}
        <div className="mt-5">
          <p className="text-xs leading-6 text-[#77746C]">
            {creator.bio ||
              "Explore this creator's Instagram content and choose a service for your campaign."}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-7 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-lg border border-[#22201E]/20 px-4 py-3 text-xs font-medium transition-colors hover:bg-[#E6E3D6]"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSelection}
            disabled={selectedPrice === null}
            className="flex-1 rounded-lg bg-[#22201E] px-4 py-3 text-xs font-medium text-white transition-colors hover:bg-[#3A3834] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Select Creator
          </button>
        </div>
      </div>
    </div>
  );
}
