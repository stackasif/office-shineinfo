
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import CampaignDetailsForm from "@/features/brands/components/checkout/CampaignDetailsForm";
import ReviewRequest from "@/features/brands/components/checkout/ReviewRequest";
import { createRequestAsync } from "@/services/requests/requestService";
import RequestSuccess from "@/features/brands/components/checkout/RequestSuccess";
import { useAuth } from "@/features/auth/AuthContext";

import Link from "next/link";
import {
  FaArrowLeft,
  FaCheckCircle,
  FaInstagram,
} from "react-icons/fa";

export default function CheckoutPage() {
  const router = useRouter();
  const { firebaseUser, getIdToken } = useAuth();

  const [currentStep, setCurrentStep] = useState("details");
  const [campaignDetails, setCampaignDetails] = useState(null);

  const [submittedRequest, setSubmittedRequest] = useState(null);


  const [checkoutData, setCheckoutData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);


useEffect(() => {
  Promise.resolve().then(() => {
    const savedData = sessionStorage.getItem("krevo-checkout");

    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);

        setCheckoutData(parsedData);

        const savedCampaignDetails = sessionStorage.getItem(
          "krevo-campaign-details"
        );

        if (savedCampaignDetails) {
          setCampaignDetails(JSON.parse(savedCampaignDetails));
        }
      } catch (error) {
        console.error("Unable to load checkout data:", error);
      }
    }

    setIsLoading(false);
  });
}, []);


  function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0,
    }).format(price);
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#E6E3D6]">
        <p className="text-sm text-[#77746C]">Loading checkout...</p>
      </div>
    );
  }

  if (!checkoutData) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#E6E3D6] px-5 text-center">
        <h1 className="text-xl font-semibold text-[#22201E]">
          No checkout details found
        </h1>

        <p className="mt-2 text-sm text-[#77746C]">
          Please select a creator before proceeding to checkout.
        </p>

        <button
          type="button"
          onClick={() => router.back()}
          className="mt-6 rounded-lg bg-[#22201E] px-5 py-3 text-sm text-white"
        >
          Go Back
        </button>
      </div>
    );
  }

  const { creator, selectedService } = checkoutData;

  async function handleSubmitRequest() {
    const token = firebaseUser ? await getIdToken() : null;
    const newRequest = await createRequestAsync({
      creator,
      selectedService,
      campaignDetails,
      token,
    });

    if (!newRequest) {
      alert("Unable to submit your request. Please try again.");
      return;
    }

    setSubmittedRequest(newRequest);

    sessionStorage.removeItem("krevo-checkout");
    sessionStorage.removeItem("krevo-campaign-details");
  }

if (submittedRequest) {
  return <RequestSuccess request={submittedRequest} />;
}

  return (
    <div className="min-h-screen bg-[#E6E3D6] px-5 py-8 text-[#22201E] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">

        {/* Page Header */}
        <div className="mb-8">
          <Link
            href={`/dashboard/creators/${creator.slug}`}
            className="mb-5 inline-flex items-center gap-2 text-sm text-[#77746C] transition-colors hover:text-[#22201E]"
          >
            <FaArrowLeft size={16} />
            Back to Creator Profile
          </Link>

          <h1 className="text-2xl font-semibold sm:text-3xl">
            Checkout
          </h1>

          <p className="mt-2 text-sm text-[#77746C]">
            Review your creator selection and campaign service.
          </p>
        </div>

        {/* Checkout Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">

          {/* Left Section */}
          <div className="space-y-6">

            {/* Creator Details */}
            <section className="rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-6">
              <h2 className="text-base font-semibold">
                Selected Creator
              </h2>

              <div className="mt-5 flex items-center gap-4">
                <img
                  src={creator.image}
                  alt={creator.name}
                  className="h-20 w-20 rounded-xl object-cover"
                />

                <div>
                  <h3 className="text-base font-semibold">
                    {creator.name}
                  </h3>

                  <p className="mt-1 text-sm text-[#77746C]">
                    {creator.username}
                  </p>

                  <p className="mt-2 text-xs text-[#77746C]">
                    {creator.category}
                  </p>
                </div>
              </div>
            </section>

            {/* Selected Service */}
            <section className="rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-6">
              <h2 className="text-base font-semibold">
                Selected Instagram Service
              </h2>

              <div className="mt-5 flex items-start gap-3">
                <div className="rounded-lg bg-[#E6E3D6] p-3">
                  <FaInstagram size={20} />
                </div>

                <div className="flex-1">
                  <h3 className="text-sm font-semibold">
                    {selectedService.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#77746C]">
                    {selectedService.description}
                  </p>

                  <p className="mt-3 text-sm font-semibold">
                    ₹{formatPrice(selectedService.minPrice)} – ₹
                    {formatPrice(selectedService.maxPrice)}
                  </p>

                  <p className="mt-1 text-xs text-[#77746C]">
                    {selectedService.unit}
                  </p>
                </div>

                <FaCheckCircle size={19}
                  className="shrink-0 text-[#77746C]"
                />
              </div>
            </section>

            {/* Campaign Details Placeholder */}

{currentStep === "details" ? (
  <CampaignDetailsForm
    initialData={campaignDetails}
    onContinue={(formData) => {
      setCampaignDetails(formData);

      sessionStorage.setItem(
        "krevo-campaign-details",
        JSON.stringify(formData)
      );

      setCurrentStep("review");
    }}
  />
) : (
  <ReviewRequest
    creator={creator}
    selectedService={selectedService}
    campaignDetails={campaignDetails}
    onBack={() => setCurrentStep("details")}
    onSubmit={handleSubmitRequest}
  />
)}

          </div>

          {/* Right Section - Order Summary */}
          <aside>
            <div className="rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-6 lg:sticky lg:top-8">
              <h2 className="text-base font-semibold">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-[#77746C]">Creator</span>
                  <span className="text-right font-medium">
                    {creator.name}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-[#77746C]">Service</span>
                  <span className="text-right font-medium">
                    {selectedService.name}
                  </span>
                </div>

                <div className="border-t border-[#DAD7CB] pt-5">
                  <div className="flex justify-between gap-4">
                    <span className="text-sm text-[#77746C]">
                      Estimated Price
                    </span>

                    <span className="text-right text-sm font-semibold">
                      ₹{formatPrice(selectedService.minPrice)} – ₹
                      {formatPrice(selectedService.maxPrice)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-[#E6E3D6] p-4">
                <p className="text-xs leading-6 text-[#77746C]">
                  This is an estimated price range. The final amount will
                  be confirmed after discussing your campaign requirements
                  with the creator.
                </p>
              </div>

              <button
                type="button"
                disabled
                className="mt-6 w-full cursor-not-allowed rounded-lg bg-[#22201E]/50 px-5 py-4 text-sm font-medium text-white"
              >
                Continue to Payment
              </button>

              <p className="mt-3 text-center text-[11px] text-[#77746C]">
                Payment will be available in the next step.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
