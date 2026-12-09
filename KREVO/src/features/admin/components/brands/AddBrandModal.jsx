
"use client";

import { useState } from "react";
import { X } from "lucide-react";

import { brandCategories } from "../../data/brands/brandsData";

export default function AddBrandModal({ isOpen, onClose, onAddBrand }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.category) {
      setError("Please fill in all fields.");
      return;
    }

    const newBrand = {
      id: Date.now(),
      name: formData.name.trim(),
      initials: formData.name
        .trim()
        .split(" ")
        .map((word) => word[0])
        .join("")
        .toUpperCase()
        .slice(0, 2),
      email: formData.email.trim(),
      category: formData.category,
      joined: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Pending",
    };

    onAddBrand(newBrand);

    setFormData({
      name: "",
      email: "",
      category: "",
    });

    setError("");
    onClose();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div className="w-full max-w-md rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] shadow-xl">

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#D4D0C3] px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold text-[#22201E]">
              Add New Brand
            </h2>

            <p className="mt-1 text-xs text-[#777368]">
              Enter the brand details below.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#777368] transition-colors hover:bg-[#E3E0D5] hover:text-[#22201E]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="space-y-4 p-5">

          {/* Brand Name */}
          <div>
            <label className="mb-2 block text-xs font-medium text-[#22201E]">
              Brand Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter brand name"
              className="w-full rounded-lg border border-[#D4D0C3] bg-[#E6E3D6] px-3 py-2.5 text-sm text-[#22201E] outline-none placeholder:text-[#777368] focus:border-[#8B8065]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-xs font-medium text-[#22201E]">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="brand@example.com"
              className="w-full rounded-lg border border-[#D4D0C3] bg-[#E6E3D6] px-3 py-2.5 text-sm text-[#22201E] outline-none placeholder:text-[#777368] focus:border-[#8B8065]"
            />
          </div>

          {/* Category */}
          <div>
            <label className="mb-2 block text-xs font-medium text-[#22201E]">
              Brand Category
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#D4D0C3] bg-[#E6E3D6] px-3 py-2.5 text-sm text-[#22201E] outline-none focus:border-[#8B8065]"
            >
              <option value="">Select category</option>

              {brandCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-xs text-red-600">
              {error}
            </p>
          )}

          {/* Form Buttons */}
          <div className="flex justify-end gap-3 border-t border-[#D4D0C3] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#D4D0C3] px-4 py-2.5 text-sm font-medium text-[#777368] transition-colors hover:bg-[#E3E0D5]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-[#22201E] px-4 py-2.5 text-sm font-medium text-[#F1EFE6] transition-colors hover:bg-[#3A3834]"
            >
              Add Brand
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
