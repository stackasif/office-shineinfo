
"use client";

import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import { getAdminCreators } from "../../../features/admin/services/creatorService";

import CreatorsStats from "../../../features/admin/components/creators/CreatorsStats";
import CreatorsFilters from "../../../features/admin/components/creators/CreatorsFilters";
import CreatorsTable from "../../../features/admin/components/creators/CreatorsTable";

export default function AdminCreatorsPage() {
  const creators = getAdminCreators();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, status]);

  const categories = [
    ...new Set(creators.map((creator) => creator.category)),
  ];

  // Filter creators
  const filteredCreators = creators.filter((creator) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      creator.name.toLowerCase().includes(searchText) ||
      creator.username.toLowerCase().includes(searchText);

    const matchesCategory =
      category === "All" || creator.category === category;

    const matchesStatus =
      status === "All" || creator.admin.accountStatus === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredCreators.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const paginatedCreators = filteredCreators.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Clear filters
  function clearFilters() {
    setSearch("");
    setCategory("All");
    setStatus("All");
  }

  return (
    <div className="flex flex-col gap-6 pb-6">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#22201E]">
          Creator Management
        </h1>

        <p className="mt-1 text-sm text-[#777368]">
          View and manage creators registered on KREVO.
        </p>
      </div>

      {/* Statistics */}
      <CreatorsStats creators={creators} />

      {/* Creator Directory */}
      <div className="overflow-hidden rounded-xl border border-[#D4D0C3] bg-[#F1EFE6]">

        <div className="border-b border-[#D4D0C3] p-5">
          <h2 className="text-sm font-semibold text-[#22201E]">
            All Creators
          </h2>

          <p className="mt-1 text-xs text-[#777368]">
            Search, filter and view creator information.
          </p>
        </div>

        {/* Filters */}
        <div className="p-4">
          <CreatorsFilters
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
            status={status}
            setStatus={setStatus}
            categories={categories}
            clearFilters={clearFilters}
          />
        </div>

        {/* Table */}
        <CreatorsTable creators={paginatedCreators} />

        {/* Pagination Footer */}
        <div className="flex flex-col gap-3 border-t border-[#D4D0C3] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs text-[#777368]">
            Showing{" "}
            {filteredCreators.length === 0 ? 0 : startIndex + 1}
            {" - "}
            {Math.min(startIndex + itemsPerPage, filteredCreators.length)}
            {" of "}
            {filteredCreators.length} creators
          </p>

          <div className="flex items-center gap-2">

            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="flex items-center gap-1 rounded-lg border border-[#D4D0C3] px-3 py-2 text-xs text-[#22201E] transition hover:bg-[#E3E0D5] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiChevronLeft size={16} />
              Previous
            </button>

            <span className="px-2 text-xs text-[#777368]">
              Page {currentPage} of {Math.max(totalPages, 1)}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="flex items-center gap-1 rounded-lg border border-[#D4D0C3] px-3 py-2 text-xs text-[#22201E] transition hover:bg-[#E3E0D5] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <FiChevronRight size={16} />
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}
