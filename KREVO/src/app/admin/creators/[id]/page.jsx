
"use client";

import { useParams, useRouter } from "next/navigation";

import {
  FiArrowLeft,
  FiShield,
  FiInstagram,
  FiFileText,
  FiUserCheck,
  FiLock,
  FiMessageSquare,
  FiSettings,
} from "react-icons/fi";

import SharedCreatorProfile from "@/features/creators/components/profile/CreatorProfile";
import { getAdminCreatorById } from "@/features/admin/services/creatorService";

const getStatusStyle = (label, value) => {
  const status = String(value || "").toLowerCase();

  if (status === "not set" || status === "not connected" || !status) {
    return {
      text: "text-[#777368]",
      icon: "text-[#969184]",
    };
  }

  if (
    status === "active" ||
    status === "verified" ||
    status === "connected"
  ) {
    return {
      text: "text-[#39734D]",
      icon: "text-[#39734D]",
    };
  }

  if (status === "pending") {
    return {
      text: "text-[#A87524]",
      icon: "text-[#A87524]",
    };
  }

  if (status === "suspended" || status === "rejected") {
    return {
      text: "text-[#B34D45]",
      icon: "text-[#B34D45]",
    };
  }

  if (label === "Profile Source") {
    return {
      text: "text-[#536D91]",
      icon: "text-[#536D91]",
    };
  }

  return {
    text: "text-[#22201E]",
    icon: "text-[#777368]",
  };
};

export default function AdminCreatorDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const creator = getAdminCreatorById(params.id);

  if (!creator) {
    return (
      <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-8 text-center">
        <h2 className="text-lg font-semibold text-[#22201E]">
          Creator Not Found
        </h2>

        <p className="mt-2 text-sm text-[#777368]">
          The creator you are looking for does not exist.
        </p>

        <button
          onClick={() => router.push("/admin/creators")}
          className="mt-5 rounded-lg bg-[#22201E] px-4 py-2 text-sm text-white"
        >
          Back to Creators
        </button>
      </div>
    );
  }

  const adminDetails = [
    {
      label: "Account Status",
      value: creator.admin.accountStatus,
      icon: FiUserCheck,
    },
    {
      label: "Verification Status",
      value: creator.admin.verificationStatus,
      icon: FiShield,
    },
    {
      label: "Profile Source",
      value: creator.admin.profileSource,
      icon: FiFileText,
    },
    {
      label: "KYC Status",
      value: creator.admin.kycStatus,
      icon: FiShield,
    },
    {
      label: "Instagram Status",
      value: creator.admin.instagramStatus,
      icon: FiInstagram,
    },
    {
      label: "Joined At",
      value: creator.admin.joinedAt,
      icon: FiFileText,
    },
  ];

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Page Navigation */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => router.push("/admin/creators")}
          className="flex w-fit items-center gap-2 text-sm text-[#777368] transition hover:text-[#22201E]"
        >
          <FiArrowLeft size={17} />
          Back to Creators
        </button>

        <button
          type="button"
          onClick={() =>
            router.push(`/admin/creators/${creator.id}/manage`)
          }
          className="flex w-fit items-center justify-center gap-2 rounded-lg bg-[#22201E] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#3B3832]"
        >
          <FiSettings size={16} />
          Manage Profile
        </button>
      </div>

      {/* Admin Information */}
      <section className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5 sm:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-[#22201E]">
            Admin Information
          </h2>

          <p className="mt-1 text-xs text-[#777368]">
            Private creator information visible only to administrators.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {adminDetails.map((item) => {
            const Icon = item.icon;
            const styles = getStatusStyle(item.label, item.value);

            return (
              <div
                key={item.label}
                className="rounded-lg bg-[#E3E0D5] p-4"
              >
                <div className="flex items-center gap-2 text-xs text-[#777368]">
                  <Icon size={15} className={styles.icon} />
                  {item.label}
                </div>

                <p className={`mt-2 text-sm font-semibold ${styles.text}`}>
                  {item.value || "Not Set"}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Admin Notes */}
      <section className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[#22201E]">
              <FiMessageSquare size={18} />
              Admin Notes
            </h2>

            <p className="mt-1 text-xs text-[#777368]">
              Internal notes for creator management and review.
            </p>
          </div>

          <span className="flex items-center gap-1.5 rounded-full bg-[#E3E0D5] px-3 py-1.5 text-xs text-[#777368]">
            <FiLock size={12} />
            Private
          </span>
        </div>

        <div className="rounded-lg border border-[#D4D0C3] bg-[#E3E0D5] p-4">
          {creator.admin.adminNotes ? (
            <p className="whitespace-pre-wrap text-sm leading-6 text-[#22201E]">
              {creator.admin.adminNotes}
            </p>
          ) : (
            <p className="text-sm text-[#969184]">
              No internal notes added yet.
            </p>
          )}
        </div>
      </section>

      {/* Shared Creator Profile */}
      <SharedCreatorProfile creator={creator} />
    </div>
  );
}
