
"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  User,
  Mail,
  Globe,
  MapPin,
  Phone,
  Pencil,
  Camera,
  CheckCircle2,
  Users,
  FileText,
  X,
} from "lucide-react";

import { FaInstagram } from "react-icons/fa";


import Sidebar from "../../../features/brands/components/dashboard/Sidebar";
import DashboardHeader from "../../../features/brands/components/dashboard/DashboardHeader";
import { useAuth } from "@/features/auth/AuthContext";

const STORAGE_KEY = "krevo-business-profile";

const initialProfile = {
  businessName: "",
  businessCategory: "",
  personName: "",
  description: "",
  website: "",
  instagram: "",
  location: "",
  email: "",
  phone: "",
  companySize: "",
  profileImage: "",
};

const categories = [
  "Fashion & Apparel",
  "Beauty & Skincare",
  "Health & Wellness",
  "Food & Beverages",
  "Fitness & Sports",
  "Electronics & Gadgets",
  "Home & Lifestyle",
  "Travel & Hospitality",
  "Jewellery & Accessories",
  "Education & EdTech",
  "E-commerce & Retail",
  "Other",
];

const inputClass =
  "mt-2 w-full rounded-xl border border-[#DAD7CB] bg-[#F7F6F0] px-4 py-3 text-sm text-[#22201E] outline-none transition focus:border-[#77746C]";

function getCompletion(profile) {
  const fields = [
    profile.businessName,
    profile.businessCategory,
    profile.personName,
    profile.profileImage,
    profile.description,
    profile.website,
    profile.instagram,
    profile.location,
    profile.email,
    profile.phone,
    profile.companySize,
  ];

  const completed = fields.filter(
    (value) => String(value || "").trim() !== ""
  ).length;

  return Math.round((completed / fields.length) * 100);
}

function DetailItem({ icon: Icon, label, value }) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6E3D6]">
        <Icon size={17} className="text-[#77746C]" />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-[#99958B]">{label}</p>
        <p className="mt-1 break-words text-sm font-medium text-[#22201E]">
          {value || "Not added yet"}
        </p>
      </div>
    </div>
  );
}

export default function BusinessProfilePage() {
  const { firebaseUser, getIdToken, refreshProfile } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [profile, setProfile] = useState(initialProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      if (firebaseUser) {
        try {
          const token = await getIdToken();
          const res = await fetch("/api/brands/profile", {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (res.ok) {
            const result = await res.json();
            if (result.success && result.data) {
              setProfile((prev) => ({
                ...prev,
                businessName: result.data.businessName || result.data.brandName || "",
                businessCategory: result.data.category || "",
                personName: result.data.contactPerson || "",
                description: result.data.description || "",
                website: result.data.website || "",
                instagram: result.data.instagram || "",
                location: result.data.location || "",
                email: result.data.email || "",
                phone: result.data.phone || "",
                companySize: result.data.companySize || "",
                profileImage: result.data.logoUrl || "",
              }));
              return;
            }
          }
        } catch (err) {
          console.error("API brand profile load failed:", err);
        }
      }

      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = {
            ...initialProfile,
            ...JSON.parse(saved),
          };
          if (!parsed.personName && parsed.contactPerson) {
            parsed.personName = parsed.contactPerson;
          }
          setProfile(parsed);
        } catch {
          console.error("Unable to load profile.");
        }
      }
    }

    loadProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  const completion = getCompletion(profile);

  function handleChange(e) {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setMessage("");
  }

  function handleImageUpload(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 1024 * 1024) {
      setError("Image size must be less than 1 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setProfile((prev) => ({
        ...prev,
        profileImage: reader.result,
      }));
    };

    reader.readAsDataURL(file);
    e.target.value = "";
  }

  async function handleSave(e) {
    e.preventDefault();

    if (!profile.businessName.trim()) {
      setError("Business / Brand Name is required.");
      return;
    }

    if (!profile.businessCategory) {
      setError("Please select a business category.");
      return;
    }

    if (!profile.personName.trim()) {
      setError("Person Name is required.");
      return;
    }

    if (
      profile.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    if (profile.website) {
      try {
        const url = new URL(profile.website);

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("Invalid URL");
        }
      } catch {
        setError("Please enter a valid website URL.");
        return;
      }
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      if (firebaseUser) {
        const token = await getIdToken();
        await fetch("/api/brands/profile", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(profile),
        });
        await refreshProfile();
      }
      setIsEditing(false);
      setError("");
      setMessage("Business profile updated successfully.");

      setTimeout(() => setMessage(""), 3000);
    } catch {
      setError("Unable to save profile. Try a smaller image.");
    }
  }

  function handleCancel() {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        setProfile({
          ...initialProfile,
          ...JSON.parse(saved),
        });
      } catch {
        setProfile(initialProfile);
      }
    } else {
      setProfile(initialProfile);
    }

    setIsEditing(false);
    setError("");
  }

  return (
    <div className="min-h-screen bg-[#E6E3D6] text-[#22201E]">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-[238px]">
        <DashboardHeader
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className="px-4 pb-12 pt-24 sm:px-6 lg:px-8">

          {/* Page Heading */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold">
              Business Profile
            </h1>

            <p className="mt-2 text-sm text-[#77746C]">
              Manage and showcase your brand information on KREVO.
            </p>
          </div>

          {message && (
            <div className="mb-5 flex items-center gap-2 rounded-xl border border-[#B8C8B5] bg-[#E6EDE3] px-4 py-3 text-sm text-[#426047]">
              <CheckCircle2 size={18} />
              {message}
            </div>
          )}

          {error && !isEditing && (
            <div className="mb-5 rounded-xl bg-[#F4E6E2] px-4 py-3 text-sm text-[#A34D4D]">
              {error}
            </div>
          )}

          {/* Profile Overview */}
          <section className="mb-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">

            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

              {/* Profile Image */}
              <div className="relative h-24 w-24 shrink-0">
                <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-[#DAD7CB] bg-[#E6E3D6]">
                  {profile.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt="Business profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Building2
                      size={34}
                      className="text-[#77746C]"
                    />
                  )}
                </div>
              </div>

              {/* Brand Details */}
              <div className="min-w-0 flex-1">
                <h2 className="break-words text-xl font-semibold">
                  {profile.businessName || "Your Business Name"}
                </h2>

                <p className="mt-1 text-sm text-[#77746C]">
                  {profile.businessCategory || "Business Category"}
                </p>

                <p className="mt-3 text-xs text-[#99958B]">
                  {profile.personName
                    ? `Managed by ${profile.personName}`
                    : "Add your contact person"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsEditing(true);
                  setError("");
                  setMessage("");
                }}
                className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#22201E] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#3A3834]"
              >
                <Pencil size={15} />
                Edit Profile
              </button>
            </div>

            {/* Profile Completion */}
            <div className="mt-7 border-t border-[#DAD7CB] pt-6">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold">
                    Profile Completion
                  </h3>
                  <p className="mt-1 text-xs text-[#77746C]">
                    Complete your details to build a stronger brand profile.
                  </p>
                </div>

                <span className="text-lg font-semibold">
                  {completion}%
                </span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-[#DAD7CB]">
                <div
                  className="h-full rounded-full bg-[#77746C] transition-all duration-500"
                  style={{ width: `${completion}%` }}
                />
              </div>

              <p className="mt-2 text-[11px] text-[#99958B]">
                {completion === 100
                  ? "Your profile is complete."
                  : "Add your missing details to improve your profile."}
              </p>
            </div>
          </section>

          {/* Business Details */}
          <section className="mb-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">

            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6E3D6]">
                <Building2 size={19} />
              </div>

              <div>
                <h2 className="text-base font-semibold">
                  Business Information
                </h2>
                <p className="mt-1 text-xs text-[#77746C]">
                  Your brand and business details.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <DetailItem
                icon={Building2}
                label="Business / Brand Name"
                value={profile.businessName}
              />

              <DetailItem
                icon={FileText}
                label="Business Category"
                value={profile.businessCategory}
              />

              <DetailItem
                icon={User}
                label="Contact Person"
                value={profile.personName}
              />

              <DetailItem
                icon={Users}
                label="Company Size"
                value={profile.companySize}
              />

              <DetailItem
                icon={MapPin}
                label="Business Location"
                value={profile.location}
              />

              <DetailItem
                icon={Globe}
                label="Website"
                value={profile.website}
              />

              <DetailItem
                icon={FaInstagram}
                label="Instagram"
                value={profile.instagram}
              />

              <DetailItem
                icon={FileText}
                label="Business Description"
                value={profile.description}
              />
            </div>
          </section>

          {/* Contact Details */}
          <section className="rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">

            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6E3D6]">
                <User size={19} />
              </div>

              <div>
                <h2 className="text-base font-semibold">
                  Contact Information
                </h2>
                <p className="mt-1 text-xs text-[#77746C]">
                  How creators and KREVO can reach your business.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <DetailItem
                icon={Mail}
                label="Business Email"
                value={profile.email}
              />

              <DetailItem
                icon={Phone}
                label="Phone Number"
                value={profile.phone}
              />
            </div>
          </section>

        </main>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 sm:p-6">

          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#ECEAE2] p-5 shadow-xl sm:p-7">

            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold">
                  Edit Business Profile
                </h2>
                <p className="mt-1 text-xs text-[#77746C]">
                  Update your brand information.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCancel}
                className="rounded-lg p-2 transition hover:bg-[#DAD7CB]"
              >
                <X size={20} />
              </button>
            </div>

            {error && (
              <div className="mb-5 rounded-xl bg-[#F4E6E2] px-4 py-3 text-sm text-[#A34D4D]">
                {error}
              </div>
            )}

            <form onSubmit={handleSave}>

              {/* Profile Photo */}
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-[#DAD7CB] bg-[#E6E3D6]">
                  {profile.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt="Profile preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Building2
                      size={28}
                      className="text-[#77746C]"
                    />
                  )}
                </div>

                <div>
                  <p className="text-sm font-medium">
                    Brand Profile Photo
                  </p>

                  <label className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#DAD7CB] bg-[#F7F6F0] px-3 py-2 text-xs font-medium hover:bg-[#E6E3D6]">
                    <Camera size={15} />
                    Upload Photo

                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                  </label>

                  {profile.profileImage && (
                    <button
                      type="button"
                      onClick={() =>
                        setProfile((prev) => ({
                          ...prev,
                          profileImage: "",
                        }))
                      }
                      className="ml-3 text-xs text-[#A34D4D]"
                    >
                      Remove
                    </button>
                  )}

                  <p className="mt-1 text-[10px] text-[#99958B]">
                    JPG or PNG. Maximum size 1 MB.
                  </p>
                </div>
              </div>

              {/* Required Details */}
              <div className="mb-6">
                <h3 className="mb-4 text-sm font-semibold">
                  Required Information
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div>
                    <label className="text-xs font-medium">
                      Business / Brand Name *
                    </label>
                    <input
                      name="businessName"
                      value={profile.businessName}
                      onChange={handleChange}
                      placeholder="Enter brand name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium">
                      Business Category *
                    </label>
                    <select
                      name="businessCategory"
                      value={profile.businessCategory}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select category</option>
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-xs font-medium">
                      Person Name *
                    </label>
                    <input
                      name="personName"
                      value={profile.personName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={inputClass}
                    />
                  </div>

                </div>
              </div>

              {/* Optional Details */}
              <div className="mb-6 border-t border-[#DAD7CB] pt-6">
                <h3 className="mb-1 text-sm font-semibold">
                  Additional Information
                </h3>
                <p className="mb-4 text-xs text-[#77746C]">
                  These details are optional.
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div className="sm:col-span-2">
                    <label className="text-xs font-medium">
                      Business Description
                    </label>
                    <textarea
                      name="description"
                      value={profile.description}
                      onChange={handleChange}
                      rows={3}
                      maxLength={500}
                      placeholder="Tell creators about your brand..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium">
                      Website
                    </label>
                    <input
                      name="website"
                      value={profile.website}
                      onChange={handleChange}
                      placeholder="https://yourbrand.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium">
                      Instagram Handle
                    </label>
                    <input
                      name="instagram"
                      value={profile.instagram}
                      onChange={handleChange}
                      placeholder="@yourbrand"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium">
                      Business Location
                    </label>
                    <input
                      name="location"
                      value={profile.location}
                      onChange={handleChange}
                      placeholder="City, State"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium">
                      Company Size
                    </label>
                    <select
                      name="companySize"
                      value={profile.companySize}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select company size</option>
                      <option value="Just me">Just me</option>
                      <option value="2-10 employees">2-10 employees</option>
                      <option value="11-50 employees">11-50 employees</option>
                      <option value="51-200 employees">51-200 employees</option>
                      <option value="201-500 employees">201-500 employees</option>
                      <option value="500+ employees">500+ employees</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-medium">
                      Business Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={profile.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium">
                      Phone Number
                    </label>
                    <input
                      name="phone"
                      value={profile.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className={inputClass}
                    />
                  </div>

                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#DAD7CB] pt-5 sm:flex-row">

                <button
                  type="button"
                  onClick={handleCancel}
                  className="rounded-xl border border-[#C9C5B8] px-5 py-3 text-sm font-medium text-[#555149] hover:bg-[#DAD7CB]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#22201E] px-6 py-3 text-sm font-medium text-white hover:bg-[#3A3834]"
                >
                  <CheckCircle2 size={16} />
                  Save Changes
                </button>

              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
