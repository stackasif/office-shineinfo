
"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import BrandsStats from "../../../features/admin/components/brands/BrandsStats";
import BrandsFilters from "../../../features/admin/components/brands/BrandsFilters";
import BrandsTable from "../../../features/admin/components/brands/BrandsTable";
import AddBrandModal from "../../../features/admin/components/brands/AddBrandModal";

import { initialBrands } from "../../../features/admin/data/brands/brandsData";

export default function BrandsPage() {
  // All brands data
  const [brands, setBrands] = useState(initialBrands);

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Add Brand Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Search and filter brands
  const filteredBrands = brands.filter((brand) => {
    const search = searchQuery.toLowerCase();

    const matchesSearch =
      brand.name.toLowerCase().includes(search) ||
      brand.email.toLowerCase().includes(search);

    const matchesStatus =
      selectedStatus === "All" ||
      brand.status === selectedStatus;

    const matchesCategory =
      selectedCategory === "All" ||
      brand.category === selectedCategory;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Add new brand
  const handleAddBrand = (newBrand) => {
    setBrands((previousBrands) => [
      newBrand,
      ...previousBrands,
    ]);
  };

  return (
    <div className="flex w-full flex-col gap-6 pt-1 pb-6">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#22201E]">
            Brand Management
          </h2>

          <p className="mt-1 text-sm text-[#777368]">
            Manage registered brands and their account status.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#22201E] px-4 py-2.5 text-sm font-semibold text-[#F1EFE6] transition hover:bg-[#3A3834]"
        >
          <Plus size={17} />
          Add New Brand
        </button>
      </div>

      {/* Statistics Cards */}
      <BrandsStats brands={brands} />

      {/* Brands Directory */}
      <div className="overflow-hidden rounded-xl border border-[#D4D0C3] bg-[#F1EFE6]">

        {/* Section Header */}
        <div className="border-b border-[#D4D0C3] p-5">
          <h3 className="text-sm font-semibold text-[#22201E]">
            Registered Brands
          </h3>

          <p className="mt-1 text-xs text-[#777368]">
            View and manage all brands registered on KREVO.
          </p>
        </div>

        {/* Search and Filters */}
        <BrandsFilters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        {/* Brands Table */}
        <BrandsTable brands={filteredBrands} />

        {/* Table Footer */}
        <div className="border-t border-[#D4D0C3] px-5 py-3">
          <p className="text-[11px] text-[#777368]">
            Showing {filteredBrands.length} of {brands.length} brands
          </p>
        </div>

      </div>

      {/* Add Brand Modal */}
      <AddBrandModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddBrand={handleAddBrand}
      />

    </div>
  );
}
