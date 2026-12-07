
"use client";

import { X, ArrowRight } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

export default function CreatorCheckoutDrawer({
  isOpen,
  onClose,
  creator,
  selectedService,
  onCheckout,
}) {
  if (!isOpen || !creator || !selectedService) {
    return null;
  }

  function formatPrice(price) {
    if (price === null || price === undefined) {
      return "Not Available";
    }

    return `₹${Number(price).toLocaleString("en-IN")}`;
  }

  const selectedPrice = selectedService.price;

  return (
    <div className="fixed inset-0 z-[70]">

      {/* Background Overlay */}
      <button
        type="button"
        aria-label="Close checkout drawer"
        onClick={onClose}
        className="absolute inset-0 bg-black/40"
      />

      {/* Drawer */}
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-[#DAD7CB] bg-[#F7F6F0] shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#DAD7CB] px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold">
              Your Selection
            </h2>

            <p className="mt-1 text-xs text-[#77746C]">
              Review your selected creator and service.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="rounded-lg p-2 text-[#77746C] transition-colors hover:bg-[#ECEAE2]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="hide-scrollbar flex-1 overflow-y-auto p-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#99958B]">
            Selected Creator
          </p>

          {/* Creator Card */}
          <div className="rounded-xl border border-[#DAD7CB] bg-[#ECEAE2] p-4">
            <div className="flex items-center gap-3">
              <img
                src={creator.image}
                alt={creator.name}
                className="h-14 w-14 rounded-xl object-cover"
              />

              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold">
                  {creator.name}
                </h3>

                <p className="mt-1 text-xs text-[#77746C]">
                  {creator.username}
                </p>

                <p className="mt-1 text-xs text-[#77746C]">
                  {creator.category}
                </p>
              </div>
            </div>

            {/* Selected Service */}
            <div className="mt-5 border-t border-[#DAD7CB] pt-4">
              <div className="flex items-center gap-2">
                <FaInstagram size={16} />

                <p className="text-xs font-semibold">
                  {selectedService.name}
                </p>
              </div>

              <p className="mt-2 text-xs leading-5 text-[#77746C]">
                {selectedService.description}
              </p>

              <p className="mt-3 text-sm font-semibold">
                {formatPrice(selectedPrice)}
              </p>

              <p className="mt-1 text-[11px] text-[#77746C]">
                {selectedService.unit}
              </p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="mt-8">
            <h3 className="text-sm font-semibold">
              Order Summary
            </h3>

            <div className="mt-4 space-y-4 rounded-xl border border-[#DAD7CB] bg-[#ECEAE2] p-4">
              <div className="flex justify-between gap-3 text-xs">
                <span className="text-[#77746C]">
                  Creator
                </span>

                <span className="font-medium">
                  {creator.name}
                </span>
              </div>

              <div className="flex justify-between gap-3 text-xs">
                <span className="text-[#77746C]">
                  Service
                </span>

                <span className="font-medium">
                  {selectedService.name}
                </span>
              </div>

              <div className="border-t border-[#DAD7CB] pt-4">
                <div className="flex justify-between gap-3 text-xs">
                  <span className="text-[#77746C]">
                    Selected Price
                  </span>

                  <span className="font-semibold">
                    {formatPrice(selectedPrice)}
                  </span>
                </div>

                <p className="mt-3 text-[11px] leading-5 text-[#77746C]">
                  Final pricing will be confirmed according to your campaign requirements and creator agreement.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#DAD7CB] bg-[#F7F6F0] p-6">
          <div className="mb-5 flex items-center justify-between">
            <span className="text-xs text-[#77746C]">
              Estimated Total
            </span>

            <span className="text-lg font-semibold">
              {formatPrice(selectedPrice)}
            </span>
          </div>

          <button
            type="button"
            onClick={onCheckout}
            disabled={selectedPrice === null || selectedPrice === undefined}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#22201E] px-5 py-4 text-sm font-medium text-white transition-colors hover:bg-[#3A3834] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continue to Checkout
            <ArrowRight size={17} />
          </button>

          <p className="mt-3 text-center text-[10px] text-[#99958B]">
            No payment will be charged at this stage.
          </p>
        </div>
      </aside>
    </div>
  );
}
