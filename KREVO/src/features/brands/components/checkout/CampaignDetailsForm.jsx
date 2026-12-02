
"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";


export default function CampaignDetailsForm({ onContinue,
  initialData, }) {
  const [formData, setFormData] = useState({
  campaignName: initialData?.campaignName || "",
  brandName: initialData?.brandName || "",
  category: initialData?.category || "",
  campaignDescription: initialData?.campaignDescription || "",
  contentRequirements: initialData?.contentRequirements || "",
  deadline: initialData?.deadline || "",
  referenceUrl: initialData?.referenceUrl || "",
  additionalInstructions: initialData?.additionalInstructions || "",
});

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    onContinue(formData);
  }

  const inputClass =
    "w-full rounded-lg border border-[#DAD7CB] bg-[#F7F6F0] px-4 py-3 text-sm text-[#22201E] outline-none transition-colors placeholder:text-[#99958B] focus:border-[#22201E]";

  const labelClass =
    "mb-2 block text-sm font-medium text-[#22201E]";

  return (
    <section className="rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-base font-semibold">
          Campaign Details
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#77746C]">
          Tell the creator about your brand and campaign requirements.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Campaign Name */}
        <div>
          <label htmlFor="campaignName" className={labelClass}>
            Campaign Name *
          </label>

          <input
            id="campaignName"
            name="campaignName"
            type="text"
            placeholder="e.g. Summer Product Launch"
            value={formData.campaignName}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>

        {/* Brand Name */}
        <div>
          <label htmlFor="brandName" className={labelClass}>
            Brand / Product Name *
          </label>

          <input
            id="brandName"
            name="brandName"
            type="text"
            placeholder="Enter your brand or product name"
            value={formData.brandName}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category" className={labelClass}>
            Product Category *
          </label>

          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={inputClass}
            required
          >
            <option value="">Select a category</option>
            <option value="Beauty & Skincare">Beauty & Skincare</option>
            <option value="Fashion">Fashion</option>
            <option value="Food & Beverage">Food & Beverage</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Health & Fitness">Health & Fitness</option>
            <option value="Technology">Technology</option>
            <option value="Travel">Travel</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Campaign Description */}
        <div>
          <label htmlFor="campaignDescription" className={labelClass}>
            Campaign Description *
          </label>

          <textarea
            id="campaignDescription"
            name="campaignDescription"
            rows={4}
            placeholder="Tell us about your campaign and what you want to achieve..."
            value={formData.campaignDescription}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>

        {/* Content Requirements */}
        <div>
          <label htmlFor="contentRequirements" className={labelClass}>
            Content Requirements *
          </label>

          <textarea
            id="contentRequirements"
            name="contentRequirements"
            rows={4}
            placeholder="Describe the content you expect from the creator..."
            value={formData.contentRequirements}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>

        {/* Deadline */}
        <div>
          <label htmlFor="deadline" className={labelClass}>
            Expected Content Deadline *
          </label>

          <input
            id="deadline"
            name="deadline"
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={formData.deadline}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>

        {/* Reference URL */}
        <div>
          <label htmlFor="referenceUrl" className={labelClass}>
            Reference URL
            <span className="ml-2 text-xs font-normal text-[#99958B]">
              (Optional)
            </span>
          </label>

          <input
            id="referenceUrl"
            name="referenceUrl"
            type="url"
            placeholder="https://example.com"
            value={formData.referenceUrl}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* Additional Instructions */}
        <div>
          <label
            htmlFor="additionalInstructions"
            className={labelClass}
          >
            Additional Instructions
            <span className="ml-2 text-xs font-normal text-[#99958B]">
              (Optional)
            </span>
          </label>

          <textarea
            id="additionalInstructions"
            name="additionalInstructions"
            rows={3}
            placeholder="Any other information you want to share..."
            value={formData.additionalInstructions}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* Continue Button */}
        <div className="border-t border-[#DAD7CB] pt-5">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#22201E] px-5 py-4 text-sm font-medium text-white transition-colors hover:bg-[#3A3834]"
          >
            Continue to Review
            <ArrowRight size={17} />
          </button>

          <p className="mt-3 text-center text-xs text-[#77746C]">
            You can review your campaign details before submitting.
          </p>
        </div>

      </form>
    </section>
  );
}
