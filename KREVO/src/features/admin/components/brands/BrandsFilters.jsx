
import { Search } from "lucide-react";

import { brandCategories } from "../../data/brands/brandsData";

export default function BrandsFilters({
  searchQuery,
  setSearchQuery,
  selectedStatus,
  setSelectedStatus,
  selectedCategory,
  setSelectedCategory,
}) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#D4D0C3] p-4 lg:flex-row lg:items-center">

      {/* Search Input */}
      <div className="flex flex-1 items-center gap-2 rounded-lg border border-[#D4D0C3] bg-[#E6E3D6] px-3">
        <Search size={16} className="shrink-0 text-[#777368]" />

        <input
          type="text"
          placeholder="Search brand name or email..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          className="w-full bg-transparent py-2.5 text-sm text-[#22201E] outline-none placeholder:text-[#777368]"
        />
      </div>

      {/* Status Filter */}
      <select
        value={selectedStatus}
        onChange={(event) => setSelectedStatus(event.target.value)}
        className="rounded-lg border border-[#D4D0C3] bg-[#E6E3D6] px-3 py-2.5 text-sm text-[#22201E] outline-none"
      >
        <option value="All">All Status</option>
        <option value="Active">Active</option>
        <option value="Pending">Pending</option>
        <option value="Suspended">Suspended</option>
      </select>

      {/* Category Filter */}
      <select
        value={selectedCategory}
        onChange={(event) => setSelectedCategory(event.target.value)}
        className="rounded-lg border border-[#D4D0C3] bg-[#E6E3D6] px-3 py-2.5 text-sm text-[#22201E] outline-none"
      >
        <option value="All">All Categories</option>

        {brandCategories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

    </div>
  );
}

