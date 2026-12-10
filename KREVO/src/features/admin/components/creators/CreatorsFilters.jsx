
"use client";

import { useState } from "react";
import { FiSearch, FiX, FiChevronDown } from "react-icons/fi";

export default function CreatorsFilters({
  search,
  setSearch,
  category,
  setCategory,
  status,
  setStatus,
  categories,
  clearFilters,
}) {
  const [categoryOpen, setCategoryOpen] = useState(false);

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-4 lg:flex-row lg:items-center">

      {/* Search */}
      <div className="relative flex-1">
        <FiSearch
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#777368]"
        />

        <input
          type="text"
          placeholder="Search creator name or Instagram handle..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-[#D4D0C3] bg-[#E6E3D6] py-2.5 pl-10 pr-3 text-sm text-[#22201E] outline-none focus:border-[#777368]"
        />
      </div>

      {/* Category Dropdown */}
      <div className="relative w-full lg:w-[200px]">

        <button
          type="button"
          onClick={() => setCategoryOpen(!categoryOpen)}
          className="flex w-full items-center justify-between rounded-lg border border-[#D4D0C3] bg-[#E6E3D6] px-3 py-2.5 text-sm text-[#22201E]"
        >
          <span>
            {category === "All" ? "All Categories" : category}
          </span>

          <FiChevronDown
            size={16}
            className={`transition-transform ${
              categoryOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Outside Click Overlay */}
        {categoryOpen && (
          <div
            onClick={() => setCategoryOpen(false)}
            className="fixed inset-0 z-40"
          />
        )}

        {/* Dropdown Options */}
        {categoryOpen && (
          <div className="absolute left-0 top-full z-50 mt-2 max-h-60 w-full overflow-y-auto rounded-lg border border-[#D4D0C3] bg-[#F1EFE6] py-1 shadow-lg">

            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setCategoryOpen(false);
              }}
              className="w-full px-3 py-2.5 text-left text-sm text-[#22201E] hover:bg-[#E3E0D5]"
            >
              All Categories
            </button>

            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setCategory(item);
                  setCategoryOpen(false);
                }}
                className={`w-full px-3 py-2.5 text-left text-sm text-[#22201E] hover:bg-[#E3E0D5] ${
                  category === item ? "bg-[#E3E0D5]" : ""
                }`}
              >
                {item}
              </button>
            ))}

          </div>
        )}
      </div>

      {/* Account Status */}
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-lg border border-[#D4D0C3] bg-[#E6E3D6] px-3 py-2.5 text-sm text-[#22201E] outline-none"
      >
        <option value="All">All Statuses</option>
        <option value="Active">Active</option>
        <option value="Pending">Pending</option>
        <option value="Suspended">Suspended</option>
        <option value="Unclaimed">Unclaimed</option>
      </select>

      {/* Clear Filters */}
      <button
        type="button"
        onClick={() => {
          clearFilters();
          setCategoryOpen(false);
        }}
        className="flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[#777368] transition hover:bg-[#E3E0D5] hover:text-[#22201E]"
      >
        <FiX size={15} />
        Clear
      </button>

    </div>
  );
}
