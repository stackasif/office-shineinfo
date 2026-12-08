
"use client";

import { campaignServiceTypes } from "../../data/campaignRequestsData";

export default function RequestFilters({
  searchQuery,
  setSearchQuery,
  selectedService,
  setSelectedService,
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-4 md:flex-row md:items-center">

      {/* Search Input */}
      <div className="flex flex-1 items-center rounded-lg border border-[#D4D0C3] bg-[#E6E3D6] px-3">
        <input
          type="text"
          placeholder="Search request ID, brand, creator..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent py-2.5 text-sm text-[#22201E] outline-none placeholder:text-[#777368]"
        />
      </div>

      {/* Service Type Filter */}
      <select
        value={selectedService}
        onChange={(e) => setSelectedService(e.target.value)}
        className="rounded-lg border border-[#D4D0C3] bg-[#E6E3D6] px-3 py-2.5 text-sm text-[#22201E] outline-none"
      >
        <option value="All">All Types</option>

        {campaignServiceTypes.map((service) => (
          <option key={service} value={service}>
            {service}
          </option>
        ))}
      </select>

    </div>
  );
}
